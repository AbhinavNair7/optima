# CLAUDE.md

## Project

**Laive Health** (app name confirmed 2026-05-26; short form "Laive" used in logos and headers). Bloodwork interpretation platform. Manual-entry results scored across 4 clusters. Information tool, not a medical service. Shipped scope in `/docs/V1-ARCHIVE.md`.

**Current state:** v1 shipped, post-v1 expansion in flight (multi-test trends, edit/delete, methodology page, /clinics partnership funnel, security headers, analytics).

## Source of truth

`/docs/Bloodwork_Source_of_Truth.md` is the canonical reference for marker optimums, units, evidence tiers, and disclaimers.

Rules.

1. Never invent marker optimums. Source of truth only.
2. If a marker is not in the source of truth, do not add it. Ask the user.
3. The 6 markers with cluster-specific optima are in section 5.2. Respect those.
4. Disclaimers in `/lib/disclaimers.ts` are verbatim from `V1-ARCHIVE.md`. Do not paraphrase.

## Tech stack

- Next.js 16 App Router (server components by default)
- TypeScript strict mode, no `any`
- Supabase — Postgres + email OTP auth + row-level security
- Tailwind CSS v4 + shadcn/ui (CSS-vars in `app/globals.css`, no `tailwind.config.ts`)
- Vercel deploy
- `proxy.ts` at root — Next.js 16 convention replacing `middleware.ts`; handles Supabase session refresh and auth redirects. Protected-prefix model: `/dashboard` and `/tests/*` require auth; all other routes are public. Authenticated users on `/` or `/login` redirect to `/dashboard`. Sign out clears the session and returns to `/`.
- `next.config.ts` ships strict security headers (CSP, X-Frame-Options DENY, X-Content-Type-Options, Referrer-Policy). Any new third-party origin must be added to the CSP allowlist there.

### Installed libraries (use these before adding new ones)

| Need | Use |
|------|-----|
| Toasts | `sonner` (the shadcn `<Toaster />` is wired in) |
| Icons | `lucide-react` |
| Charts | `recharts` (already used by trend views) |
| Date input | `react-day-picker` via shadcn `Calendar` + `Popover` |
| Validation | `zod` |
| Date helpers | `date-fns` |
| Primitives | `@base-ui/react` (under shadcn) |
| Product analytics | `posthog-js` (provider in `components/analytics/posthog-provider.tsx`) |
| Web vitals + page views | `@vercel/analytics`, `@vercel/speed-insights` |
| External forms | Tally embed (feedback + clinic inquiries) |

### Banned / do not add

- State libraries: Zustand, Redux, Jotai, React Query. `useState` plus Supabase server actions only.
- Stripe (no payments in v1).
- Sentry (Vercel logs + PostHog cover current needs).
- The `resend` npm package. OTP email delivery is configured at the Supabase Auth layer (SMTP provider). Do not import Resend in app code.
- No `tailwind.config.ts`. Tailwind v4 is configured via `postcss.config.mjs` + `app/globals.css` only.

Add vitest for engine and utility tests only. Tests live in `/lib/engine/__tests__/` and `/lib/utils/__tests__/`. No UI or component tests.

## File structure

```
/app
  layout.tsx                 Root layout, mounts PostHog, Vercel Analytics, Speed Insights
  page.tsx                   Public landing page (no auth)
  /privacy                   Privacy policy (public)
  /terms                     Terms of use (public)
  /methodology               Public methodology explainer
  /clinics                   B2B partnership page with embedded Tally inquiry form
  /(auth)/login              Email OTP continue flow
  /(app)/layout.tsx          Authed shell — sets up AuthAwareSiteHeader, AppBreadcrumb
  /(app)/dashboard           Dashboard (test list + cross-test trends)
  /(app)/tests/new           Entry form
  /(app)/tests/[id]          Results overview (ClusterRings + summary)
  /(app)/tests/[id]/edit     Edit a saved test
  /(app)/tests/[id]/[cluster] Cluster drill-down (range bars, recommendations)
  /dev/login                 Dev-only password sign-in shortcut (gated on NODE_ENV + DEV_LOGIN_ENABLED)
  /dev/playground            Component playground (dev only)
/components
  /ui                        shadcn/ui components
  /analytics                 PostHog provider, page-event tracker, identify, test-view event
  /auth                      LoginForm (email OTP)
  /entry                     Entry form pieces (form, marker-row, date-picker)
  /results                   ClusterRings, marker cards, range bars, trend charts, sparklines, next-steps, test-actions
  /landing                   Landing sections + Reveal wrapper + ForClinics teaser
  /clinics                   Tally embed wrapper for the clinic inquiry form
  site-header.tsx            Public/login/app header variants
  site-footer.tsx            Footer (links + disclaimer line)
  auth-aware-site-header.tsx Server component that picks header variant from Supabase session
  app-breadcrumb.tsx         In-app breadcrumb
  feedback-link.tsx          Tally feedback button (app header)
  support-email-link.tsx     mailto link using lib/contact.ts
/lib
  /actions                   Server actions (email-otp, sign-out, tests)
  /engine                    Scoring (score.ts) + multi-test trends (trends.ts) + tests
  /landing                   Static demo data for landing visuals
  /results                   Test loaders (test-data.ts, all-tests-data.ts)
  /supabase                  server / client / session helpers
  /utils                     Unit converters, test-validation + vitest tests
  clusters.ts                Cluster config, confidence config, non-blood predictors
  contact.ts                 Single support email constant
  disclaimers.ts             Verbatim disclaimer strings (single source of truth)
  types.ts                   Shared TypeScript types
  utils/index.ts             cn() helper
/data
  markers.json               35 Tier-1 markers with optima, evidence, reference ranges
  panels.json                Preset panels (Essentials, Extended performance, Routine basic)
/docs
  V1-ARCHIVE.md              v1 shipped spec
  V0-ARCHIVE.md              v0 record
  DESIGN.md                  Tokens (palette, type, components)
  DESIGN_REFERENCE.md        Visual references
  SCHEMA.md                  Data contracts
  RUN.md                     Local dev guide
  Bloodwork_Source_of_Truth.md  Canonical marker reference
  DEFERRED.md                Optional follow-ups
/supabase/migrations         SQL migrations (schema + RLS grants + RPCs)
/scripts                     One-off scripts
.cursor/rules                Cursor MDC rules (project-core, ui, engine)
proxy.ts                     Next.js 16 session proxy (replaces middleware)
next.config.ts               Security headers (CSP, etc.)
CLAUDE.md                    This file
AGENTS.md                    Codex-compatible project brief
DECISIONS.md                 Decision log — append when decisions are made
```

## Conventions

1. Server components by default. `"use client"` only when needed (interactivity, hooks, browser APIs).
2. Server actions for mutations (`/lib/actions/`).
3. shadcn/ui for all base UI. Do not roll custom buttons, inputs, selects, popovers, calendars. A bare `<button>` with `role="radio"`, a disclosure toggle, or a full-row click target is not "rolling a custom button" — those are distinct UI patterns.
4. Tailwind only. No CSS modules, no separate stylesheets. Use CSS variables from `app/globals.css` (`var(--cluster-...)`, `var(--status-...)`, `var(--surface-...)`) rather than hard-coded hex values in components.
5. One component per file, named export matching filename.
6. Files kebab-case, components PascalCase.
7. Types in `/lib/types.ts` or co-located with component.
8. Async server components for data fetching, no `useEffect` for initial load.
9. Mask sensitive fields from PostHog session recording with `data-ph-mask` on the container element.
10. New third-party scripts/iframes require a CSP update in `next.config.ts`.
11. File length is not a refactor trigger on its own. Split a file only when there is a clean seam (independent component with stable props, pure utility, isolated state) — not because it crossed an arbitrary line count. A 500-line cohesive form is better than three files passing 10 props between each other.
12. Use installed libraries before reaching for new ones (see project-core.mdc list). Dependency bumps go in their own PR, not bundled with refactors.

## Before refactoring — verify, don't trust

The audit that produced this codebase's last cleanup made several false claims (dead code that was used, "anti-patterns" that were the library's official API, font mismatches that didn't exist). Treat every refactor finding as a hypothesis until verified against the actual code.

1. Before deleting "dead" code: `grep -rn <symbol>` across the repo. If it has any reference, it is not dead.
2. Before flagging an API as an anti-pattern: open the component file and check which library it wraps. `@base-ui/react` uses `render` props for slot composition; that is not a Radix `asChild` mistake.
3. Before "deduping" two functions: read both. If they diverge anywhere (signature, error path, edge case), they are not duplicates.
4. Before splitting a component: identify the seam and count the props that would cross it. If the split needs >4 shared-state props, the component is cohesive — leave it.
5. Before claiming a doc is stale: `git log -1 -- <doc>` and read the file. Last-modified date and content drift are different things.
6. Audit reports from subagents are unreviewed claims. Cross-check them with grep / Read before acting.

## UI writing style

All user-facing copy follows these rules.

1. Direct and punchy.
2. Short declarative sentences.
3. No em dashes, no semicolons, no colons in body copy.
4. No "we" or "let us" or AI-sounding phrasing.
5. Scannable, no walls of text.
6. Action verbs in buttons (Add test, See results, Save).

Examples.

Good. "Add your first test."
Bad. "Let's add your first test together — it only takes a minute!"

Good. "5 markers entered. 3 missing from the Tier-1 panel."
Bad. "You've entered 5 markers, but unfortunately you're missing 3 important ones from the Tier-1 panel."

Exception. The `/clinics` page uses a slightly more formal B2B-professional register (still no em dashes, still tight). Do not bring that register back into the consumer surface.

## Do not

1. Never use diagnostic language. Never say "you have X" or "you may have X".
2. Never recommend prescription medicines or supplements.
3. Never invent marker optimums.
4. Never add fluff disclaimers everywhere. Use only the two verbatim disclaimers exported from `/lib/disclaimers.ts`.
5. Never add features outside shipped scope without asking.
6. Never use `any` in TypeScript.
7. Never commit `.env.local` or secrets. `.env.example` lists every variable the app reads.
8. Never add a loading spinner that lasts more than 300ms without a skeleton.
9. Never bypass the CSP by inlining a script or iframe whose origin is not in `next.config.ts`.

## Domain rules

1. Cluster display names vs internal IDs. Display: "Live Longer", "Move Freely", "Think Sharper", "Look Better". Internal IDs in code and DB: `longevity`, `physical`, `mind`, `aesthetics`. Never use display names in code, never use IDs in UI copy.
2. Markers can carry different optima per cluster but only 6 do (Ferritin, TSAT, Total Testosterone men, IGF-1, Omega-3 Index, Active B12). Default is universal optimum.
3. Status is `optimal` / `suboptimal` / `over` / `not_entered`.
4. Score is 0 to 100. Two-sided markers: 100 inside [min, max] band; decay to 0 at one range-width past each edge. Formula: `clamp(round(100 * (1 - distance / width)), 0, 100)`. Guard for width = 0. One-sided markers: 100 inside the bound, decay past it. Cluster score = tier-weighted average (T1=4, T2=2, T3=1) over entered markers only. Zero entered → no-data state.
5. Unit conversion is required for HbA1c (mmol/mol vs %), glucose (mmol/L vs mg/dL), LDL (mmol/L vs mg/dL), creatinine (umol/L vs mg/dL), bilirubin (umol/L vs mg/dL). See `/lib/utils/units.ts`.
6. Display rounding. Lipids to 1 decimal, HbA1c to 1 decimal, integer markers (ferritin, B12) to nearest whole.
7. Trend views (`lib/engine/trends.ts`) operate on series of saved tests and reuse the same scoring engine. No alternate scoring path.

## When stuck

Stop and ask the user. Do not guess on marker optimums, do not invent unit conversions, do not assume new features. Direct, short questions.
