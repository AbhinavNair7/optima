# Optima

Bloodwork interpretation platform. Users manually enter blood test values and receive goal-specific scores across four clusters: Live Longer, Move Freely, Think Sharper, Look Better. Trends across multiple saved tests.

Information tool. Not a medical service.

**Live:** https://optima-project.vercel.app  
**Status:** v1 shipped + post-v1 expansion (trends, edit/delete, methodology, /clinics, security headers, analytics). See `PROGRESS.md`.

---

## Stack

- Next.js 16 (App Router, server components by default)
- TypeScript strict mode
- Supabase — Postgres + email OTP auth + row-level security
- Tailwind CSS v4 + shadcn/ui (CSS-vars in `app/globals.css`; no `tailwind.config.ts`)
- Vercel deploy, `@vercel/analytics` + `@vercel/speed-insights`
- PostHog (`posthog-js`) for product analytics + session replay
- Tally embeds for feedback (app header) and clinic inquiries (`/clinics`)
- `sonner` toasts, `lucide-react` icons, `recharts` for trend charts, `react-day-picker`, `zod`, `date-fns`
- `next.config.ts` ships strict security headers (CSP, X-Frame-Options DENY, X-Content-Type-Options, Referrer-Policy)

---

## Local Development

See `docs/RUN.md` for full setup. Quick start:

```bash
npm install
npm run dev
```

Requires `.env.local` — see `.env.example` for the full list of variables.

```bash
npm test         # scoring engine + unit converters
npm run lint
npm run build
```

---

## Project Structure

```
/app
  layout.tsx                 Root layout (PostHog, Vercel Analytics, Speed Insights)
  page.tsx                   Public landing page
  /privacy                   Privacy policy
  /terms                     Terms of use
  /methodology               Public methodology explainer
  /clinics                   B2B partnership page + embedded Tally inquiry form
  /(auth)/login              Email OTP continue flow
  /(app)/dashboard           Dashboard (test list + cross-test trends)
  /(app)/tests/new           Entry form
  /(app)/tests/[id]          Results overview (ClusterRings)
  /(app)/tests/[id]/edit     Edit a saved test
  /(app)/tests/[id]/[cluster] Cluster drill-down
  /dev/login                 Dev-only password sign-in (NODE_ENV + DEV_LOGIN_ENABLED)
  /dev/playground            Component playground

/components
  /ui                        shadcn/ui components
  /analytics                 PostHog provider + event helpers
  /auth                      LoginForm
  /entry                     Entry form components
  /results                   Results, drill-down, trend charts, sparklines, range bars
  /landing                   Landing sections, report scroll story, ForClinics teaser
  /clinics                   Tally embed wrapper
  site-header.tsx, site-footer.tsx, auth-aware-site-header.tsx,
  app-breadcrumb.tsx, feedback-link.tsx, support-email-link.tsx

/lib
  /actions                   Server actions (email-otp, sign-out, tests)
  /engine                    Scoring engine + trends + vitest tests
  /landing                   Static demo data for landing visuals
  /results                   Test loaders (test-data, all-tests-data)
  /supabase                  Server/client/session helpers
  /utils                     Unit converters, test-validation + tests
  clusters.ts, contact.ts, disclaimers.ts, types.ts, utils.ts

/data
  markers.json               35 Tier-1 markers with optima, evidence, reference ranges
  panels.json                Preset panels (Thriva, Medichecks, NHS)

/supabase/migrations         SQL migrations (schema + RLS + RPCs)
/docs                        Spec, design, source-of-truth, run guide
/.cursor/rules               Cursor MDC rules

proxy.ts                     Next.js 16 session proxy (replaces middleware)
next.config.ts               Security headers (CSP)
```

---

## Key Documents

| File | Purpose |
|------|---------|
| `CLAUDE.md` | Coding rules, stack, conventions |
| `AGENTS.md` | Codex-compatible project brief |
| `docs/V1-ARCHIVE.md` | v1 product spec, scoring, disclaimers |
| `docs/Bloodwork_Source_of_Truth.md` | Canonical marker data and optima |
| `docs/DESIGN.md` | Palette, typography, component specs |
| `docs/SCHEMA.md` | markers.json / panels.json contracts |
| `docs/RUN.md` | Local dev guide + env vars |
| `docs/DEFERRED.md` | Optional follow-ups |
| `PROGRESS.md` | Current status and open items |
| `DECISIONS.md` | Decision log (append-only) |
