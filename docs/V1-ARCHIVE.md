# V1 Archive

Complete record of what v1 shipped. Kept as reference for maintenance and v2 planning. Do not modify.

For v0 history see `docs/V0-ARCHIVE.md`.

---

## What v1 is

Premium manual-entry blood test interpretation. Users enter lab values, the app maps each marker against goal-specific optima across four clusters, and returns ClusterRings plus sub-category drill-downs with range bars, evidence, and NHS reference ranges.

Live URL: **https://www.laivehealth.com**

Completed: **2026-05-22** (9 build chunks)

---

## What changed from v0

| Area | v0 | v1 |
|------|----|----|
| Entry | Flat marker list | Preset-aware ordering, cluster filter, tag pills, description toggle |
| Results overview | Recharts radar | ClusterRings 2×2 grid with confidence chips |
| Drill-down | Flat marker table | Sub-category groups, RangeBar, default-open evidence, NHS reference ranges |
| Scoring | Midpoint decay | Band model (100 inside optimum, decay one width past edge) |
| Cluster score | Flat average | Tier-weighted (T1=4, T2=2, T3=1) over entered markers only |
| Data | Basic marker fields | clusterTags, subCategory, description, studySummary, plausibilityMax, referenceRange |
| Security | Basic validation | Daily test limit, plausibility bounds, security headers, error boundaries |
| Login | Generic 429 message | Email OTP with specific rate-limit copy |

---

## Routes

| Route | What it does |
|-------|-------------|
| `/login` | Email OTP auth |
| `/` | Dashboard. Test list by date desc |
| `/tests/new` | Entry form with preset + cluster filter |
| `/tests/[id]` | Results overview. ClusterRings |
| `/tests/[id]/[cluster]` | Drill-down. Sub-category groups, RangeBar, evidence, next tests |

---

## Key components

| File | Role |
|------|------|
| `components/entry/entry-form.tsx` | Preset ordering, cluster filter, save |
| `components/entry/marker-row.tsx` | Value input, cluster pills, description toggle |
| `components/results/cluster-rings-card.tsx` | 2×2 ring overview with confidence chips |
| `components/results/range-bar.tsx` | Optimum band, reference band, value dot |
| `components/results/marker-card.tsx` | Drill-down marker row with evidence |

---

## Engine and data

| File | Role |
|------|------|
| `/lib/engine/score.ts` | Band scoring, tier-weighted cluster scores, confidence coverage |
| `/lib/utils/units.ts` | HbA1c, glucose, LDL, creatinine, bilirubin conversion |
| `/lib/actions/tests.ts` | createTest with daily limit + plausibility validation |
| `/data/markers.json` | 35 Tier-1 markers with v1 enrichment fields |
| `/data/panels.json` | Thriva Active, Medichecks Ultimate, NHS Routine |

New `markers.json` fields: `clusterTags`, `description`, `plausibilityMax`, `referenceRange`; per-cluster `subCategory`; per-evidence `studySummary`.

Reference ranges: NHS UK pathology adult ranges on **26 / 35** markers. Source decision 2026-05-22.

Database unchanged from v0: `tests` + `test_entries` with RLS.

---

## Scoring (final)

- Status: `optimal` / `suboptimal` / `over` / `not_entered`
- Two-sided: 100 inside [min, max]; decay to 0 one range-width past each edge
- One-sided: 100 inside bound, linear decay past it
- Cluster score: tier-weighted average over **entered** markers only. Zero entered → no-data state
- Weights: T1=4, T2=2, T3=1
- Confidence chip: Provisional (<⅓ T1), Indicative (⅓–⅔), Solid (>⅔). Zero entries → no-data

Six markers with cluster-specific optima: Ferritin, TSAT, Total Testosterone (men), IGF-1, Omega-3 Index, Active B12.

---

## Disclaimers (verbatim — do not paraphrase)

Footer (all app pages):

> This is an information tool, not medical advice. The ranges shown are descriptive associations from population-level evidence, not personalised clinical targets. Discuss any abnormal or borderline result with a registered clinician.

Cluster drill-down banner:

> Where evidence is weak or contested, this is flagged. Where blood is a weak substrate, non-blood predictors are signposted as more appropriate.

---

## Out of scope (v2 candidates)

Trend view, edit/delete test, settings, onboarding, PDF upload, new markers, payments, full visual redesign to Function Health bar, public marketing site.

See `DECISIONS.md` v2 table and `docs/DEFERRED.md` for optional follow-ups.

---

## Pre-launch checklist (manual)

- [ ] Full flow: sign in → add test → results → drill-down → mobile at 375px
- [ ] Both disclaimers present (footer + drill-down banner)
- [ ] Vercel Analytics enabled
- [ ] Supabase redirect URLs set for production domain
- [x] App name confirmed ("Laive Health", short form "Laive")
- [ ] Thriva Active preset reviewed (no current "Active" product on Thriva site)
- [ ] Medichecks preset reviewed against live panel

---

## Tech versions (at v1 completion)

- Next.js 16.2.6
- React 19.2.4
- @supabase/ssr 0.10.3
- Tailwind 4
- TypeScript 5
- Vitest (engine + utils only)
