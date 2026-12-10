# V0 Archive

Complete record of what was built, deployed, and verified. Kept as reference for v1 development. Do not modify.

---

## What v0 is

A working MVP. Not ready to ship publicly. Covers the full technical loop: auth → entry → scoring → results → dashboard → production. The foundation is solid. Most of what needs to change is UI, UX, and content depth.

Live URL: **https://optima-blue-three.vercel.app**

---

## What was built

| Route | What it does |
|-------|-------------|
| `/login` | Magic-link auth. Email input. Supabase `signInWithOtp`. |
| `/auth/callback` | Exchanges code for session, redirects to `/`. |
| `/` | Dashboard. Test list sorted by date desc. Empty state. |
| `/tests/new` | Entry page. Date picker, panel preset dropdown, marker list grouped by cluster, inline value + unit inputs. |
| `/tests/[id]` | Results overview. 2×2 radar chart grid via Recharts. Cluster score per card. |
| `/tests/[id]/[cluster]` | Cluster drill-down. Marker table with status pills, tier badges, expandable evidence. Recommended next tests section. |

## Core library

| File | What it does |
|------|-------------|
| `/lib/engine/score.ts` | `scoreMarker`, `scoreCluster`. Scoring formula, status logic. |
| `/lib/utils/units.ts` | Unit conversion for HbA1c, glucose, LDL, creatinine, bilirubin. |
| `/lib/actions/send-magic-link.ts` | Server action. Builds `emailRedirectTo` from forwarded headers (Vercel-safe). |
| `/lib/actions/tests.ts` | Server action. Inserts test + entries into Supabase. |
| `/lib/supabase/server.ts` | SSR Supabase client. |
| `/lib/supabase/session.ts` | Session proxy (Next.js 16 replacement for middleware). |

## Data files

| File | Contents |
|------|---------|
| `/data/markers.json` | 35 Tier-1 markers. Each has id, name, fullName, category (lab grouping), units, clusters (tier + optimum + evidenceRef + rationale per cluster), panels. **No sub-category field.** |
| `/data/panels.json` | 3 presets: Thriva Active, Medichecks Ultimate, NHS Routine. |

## Database (Supabase — still valid for v1)

```sql
tests (id uuid pk, user_id uuid fk auth.users, test_date date, created_at timestamptz)
test_entries (id uuid pk, test_id uuid fk tests, marker_id text, value numeric, unit text)
```

RLS: users own their rows only. `auth.uid() = user_id` policy on both tables.

## Tests

14 passing Vitest tests covering scoring engine and unit conversions.
Run with `npm test`.

## Known gaps entering v1

These are the things v0 does not do well. They form the basis for v1.

1. **Entry UX** — Hard to enter a test. Marker discovery is poor. Needs rethinking.
2. **Sub-categories** — `markers.json` has a flat `category` (lab grouping like "Iron"). The source of truth has a richer taxonomy (Hair, Skin, Energy & Vitality, etc.) per cluster. This layer is absent from the data model and UI.
3. **Evidence display** — Expandable evidence in the drill-down exists but is not prominent. Suboptimal markers do not surface evidence by default.
4. **Reference range vs optimum** — The app shows optimum range only. Users expect to also see the lab reference range to understand context.
5. **Rate-limiting UX** — Supabase `over_email_send_rate_limit` (429) currently surfaces as a generic "Magic link could not be sent" message. Needs a specific, actionable message.
6. **Security hardening** — No input sanitisation beyond Zod, no explicit rate-limit handling in the app layer.
7. **UI polish** — Visual quality is functional but not close to the design reference (Function Health, Levels).
8. **No sub-category drill-down** — Cannot see "this marker is relevant to Hair in Look Better" in the UI.

---

## Decisions carried forward to v1

- Supabase + Next.js App Router + Tailwind + shadcn/ui + Recharts. No state libraries.
- Internal cluster IDs: `longevity`, `physical`, `mind`, `aesthetics`.
- Display names: "Live Longer", "Move Freely", "Think Sharper", "Look Better".
- Scoring: 0–100, 100 at optimum midpoint, linear decay, clamp at 0.
- Status: `optimal` / `suboptimal` / `over` / `not_entered`.
- Two disclaimers verbatim from PRD. No others.
- vitest for engine and utils only. No UI tests.
- `markers.json` stays as the static source of marker data.

---

## Tech versions (at time of v0 completion)

- Next.js 16.2.6
- React 19.2.4
- @supabase/ssr 0.10.3
- Recharts 3.8.1
- Tailwind 4
- TypeScript 5
- Vitest 4.1.6
