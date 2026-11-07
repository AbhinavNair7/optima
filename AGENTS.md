# AGENTS.md — Laive Health

App name: **Laive Health** (confirmed 2026-05-26; short form "Laive" used in logos and headers).

Read this before writing any code. `CLAUDE.md` is the long-form companion — same rules, same stack — read both if you have time.

**Current state:** v1 shipped + post-v1 expansion (multi-test trends, edit/delete tests, methodology page, /clinics partnership funnel, security headers, PostHog).

## What this is

Manual-entry blood test interpretation. Users enter values, the engine scores each marker against goal-specific optima across four clusters and returns ClusterRings plus drill-downs. Trends across multiple saved tests.

Information tool. Not a medical service. No diagnoses, no prescription recommendations.

## Four clusters

Display names and internal IDs are separate. Use display names in all UI copy. Use internal IDs in code, TypeScript types, and database.

| Display name | Internal ID | User intent |
|---|---|---|
| Live Longer | `longevity` | How long, and how well, do I live? |
| Move Freely | `physical` | How well do I move, feel, recover? |
| Think Sharper | `mind` | How clearly do I think, how stable is my mood, how do I protect my brain long-term? |
| Look Better | `aesthetics` | How do I look — skin, hair, body, teeth? |

## Critical rules (never break)

1. Never invent marker optimums. Use `/docs/Bloodwork_Source_of_Truth.md` only.
2. Only 6 markers have cluster-specific optima. Everything else is universal. The 6: Ferritin, TSAT, Total Testosterone (men), IGF-1, Omega-3 Index, Active B12 (HoloTC). Source: section 5.2 of the source of truth.
3. Never use `any` in TypeScript.
4. Never add state libraries — Zustand, Redux, Jotai, React Query are all banned.
5. Never use diagnostic language. Never say "you have X" or "you may have X".
6. Two disclaimers only — verbatim from `/lib/disclaimers.ts` (which mirrors `/docs/V1-ARCHIVE.md`). No paraphrasing, no additions.
7. Never commit `.env.local` or secrets. `.env.example` lists every variable the app reads.
8. Never add a third-party script/iframe without updating the CSP in `next.config.ts`.
9. If unsure on a domain question (marker values, unit conversions, clinical meaning), stop and flag it. Never guess.

## Tech stack

- Next.js 16 App Router, TypeScript strict mode
- Supabase (Postgres, email OTP auth, RLS). OTP email delivery uses Supabase Auth's SMTP layer — do not import the `resend` npm package.
- Tailwind CSS v4 + shadcn/ui (CSS-vars in `app/globals.css`; no `tailwind.config.ts`)
- Vercel deploy. `@vercel/analytics` + `@vercel/speed-insights` mounted in root layout.
- PostHog (`posthog-js`) for product analytics + session replay (sensitive UI masked via `data-ph-mask`).
- Tally embeds for feedback (app header) and clinic inquiries (`/clinics`).
- `sonner` for toasts. `lucide-react` for icons. `recharts` for trend charts. `react-day-picker` for dates. `zod` for validation. `date-fns` for date helpers.
- vitest for engine and utility tests only — no UI tests.
- `proxy.ts` at root — Next.js 16 session proxy (replaces `middleware.ts`). Protected-prefix model: `/dashboard` and `/tests/*` require auth.
- `next.config.ts` ships strict security headers (CSP, X-Frame-Options DENY, X-Content-Type-Options, Referrer-Policy).

## Key documents

1. `CLAUDE.md` — coding conventions and constraints (long form)
2. `DECISIONS.md` — permanent product and tech decisions (append-only)
3. `/docs/V1-ARCHIVE.md` — shipped product spec, scoring, disclaimers
4. `/docs/SCHEMA.md` — markers.json and panels.json data contracts
5. `/docs/DESIGN.md` — visual tokens, components, CSS variables
6. `/docs/Bloodwork_Source_of_Truth.md` — canonical source for all marker data
8. `/docs/DEFERRED.md` — optional follow-ups, known gaps, manual QA (not blockers)
9. `/docs/RUN.md` — local setup and env vars

## File structure

```
/app
  layout.tsx                 Root layout (PostHog, Vercel Analytics, Speed Insights)
  page.tsx                   Public landing
  /privacy                   Privacy policy
  /terms                     Terms of use
  /methodology               Public methodology explainer
  /clinics                   B2B partnership page + embedded Tally inquiry form
  /(auth)/login              Email OTP sign-in
  /(app)/dashboard           Dashboard (test list + cross-test trends)
  /(app)/tests/new           Entry form
  /(app)/tests/[id]          Results overview (ClusterRings)
  /(app)/tests/[id]/edit     Edit a saved test
  /(app)/tests/[id]/[cluster] Cluster drill-down
  /dev/login                 Dev-only password sign-in (NODE_ENV + DEV_LOGIN_ENABLED gated)
  /dev/playground            Component playground
/components
  /ui                        shadcn/ui components
  /analytics                 PostHog provider + event helpers
  /auth                      LoginForm
  /entry                     Entry-specific components
  /results                   Results, drill-down, trend charts, sparklines, range bars
  /landing                   Landing sections, Reveal wrapper, ForClinics teaser
  /clinics                   Tally embed wrapper
  site-header.tsx, site-footer.tsx, auth-aware-site-header.tsx, app-breadcrumb.tsx,
  feedback-link.tsx, support-email-link.tsx
/lib
  /actions                   Server actions (email-otp, sign-out, tests)
  /engine                    Scoring + trends + tests
  /landing                   Static demo data
  /results                   Test loaders
  /supabase                  Server/client/session helpers
  /utils                     cn(), unit converters, test-validation + tests
  clusters.ts, contact.ts, disclaimers.ts, types.ts
/data
  markers.json               35 Tier-1 markers
  panels.json                Preset panels (Essentials, Extended performance, Routine basic)
/supabase/migrations         SQL migrations
proxy.ts                     Next.js 16 session proxy
next.config.ts               Security headers
```

## Conventions

- Server components by default. `"use client"` only for interactivity, hooks, browser APIs.
- Server actions for all mutations (`/lib/actions/`).
- shadcn/ui for all base UI. Bare `<button>` with `role="radio"`, disclosure toggles, and full-row click targets are not "custom buttons" — they're distinct patterns.
- Tailwind only. Reference CSS variables (`var(--cluster-...)`, `var(--status-...)`) rather than hex literals.
- One named export per file. Files kebab-case, components PascalCase.
- Types in `/lib/types.ts` or co-located with component.
- Async server components for data fetching. No `useEffect` for initial load.
- Mask PII in PostHog session replay with `data-ph-mask` on the container.
- File length alone is not a refactor reason. Split only at clean seams. Don't invent abstractions for single-use sites.
- Dependency bumps go in their own PR, separate from feature/refactor work.

## Verify before refactoring

Refactor findings (yours or a subagent's) are hypotheses. Verify each against the actual code before acting:
- "Dead code": grep the symbol. Any reference means it lives.
- "Anti-pattern" (e.g. Popover `render` prop): check the library. `@base-ui/react` uses `render` for slot composition by design.
- "Duplicate function": read both. Different signature or edge case means not a duplicate.
- "Stale doc": read it. Last-modified date and wrong content are different things.
- "Tech-stack mismatch": grep the config (`app/layout.tsx`, `globals.css`).

## Scoring rules

- Status: `optimal` | `suboptimal` | `over` | `not_entered`
  - `optimal`: value within optimum range
  - `suboptimal`: value below min
  - `over`: value above max
- **Two-sided markers:** Score 100 anywhere inside [min, max]. Outside: decay to 0 at one range-width past the edge. Formula: `clamp(round(100 * (1 - distance / width)), 0, 100)`. Guard against width = 0.
- **One-sided optima** (e.g. ApoB max-only): score 100 inside the bound, decay linearly past it.
- Convert to default unit before scoring. See `/lib/utils/units.ts`.
- Cluster score = tier-weighted average over entered markers only. Weights: T1 = 4, T2 = 2, T3 = 1. Zero entered markers → no-data state, not 0.
- Confidence chip per cluster: coverage = entered T1 / total T1. < 1/3 Provisional, 1/3–2/3 Indicative, > 2/3 Solid. Zero entries → no-data state.
- Trend views (`lib/engine/trends.ts`) reuse the same scoring engine across a series of saved tests. No alternate path.

## UI copy style

- Direct and punchy. Short sentences.
- No em dashes, no semicolons in body copy.
- No "we", "let's", or AI-sounding phrases.
- Action verbs in buttons: "Add test", "See results", "Save".
- `/clinics` uses a slightly more formal B2B-professional register — don't bring that voice back into the consumer surface.
