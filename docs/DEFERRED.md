# DEFERRED — Optional follow-ups and known gaps

Items here are **not blockers** for shipping. Loopholes, polish, extra tests, or manual checks worth revisiting later.

Use `DECISIONS.md` for resolved product decisions.  
Use `PROGRESS.md` for must-fix-before-launch items.

---

## Open follow-ups

| Item | Context | Suggested when | Status |
|------|---------|----------------|--------|
| Alternate-unit plausibility vitest | `validatePlausibilityBounds` converts to default unit before compare. Optional: one case (e.g. HbA1c in `%`). | Low priority | Open |
| Daily limit counts `created_at` only | `createTest` limits by rows created today. Backdated `test_date` does not count. Fine for abuse prevention. | If product rule should change to "20 tests dated today" | Accepted as-is |
| Manual `error.tsx` smoke test | Route error boundaries exist. Dev-only: throw in a page segment, confirm "Something went wrong." + dashboard link. | Before any major release | Open |
| Review `description` / `studySummary` copy | Some markers may have review flags in JSON. | Content pass | Open |
| `markers.json` plausibility placeholders | Markers with conservative `plausibilityMax` flagged in JSON need manual review. | Ad hoc | Open |
| Reference ranges on 9 markers | 26 / 35 markers have NHS reference ranges. Remaining 9 need source review if display required. | When the drill-down adds reference ranges to those rows | Open |
| Clinic page B2B product scope | `/clinics` is marketing + Tally inquiry only. Real B2B product (clinic accounts, patient invites, multi-tenant) is phase 2 if inquiries warrant. | When 3+ qualified clinic inquiries land | Open |

---

## Manual QA checklist

### Security

- [ ] Submit value above `plausibilityMax` → error names marker
- [ ] Normal save still works
- [ ] `curl -I` production URL → CSP, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin
- [ ] CSP did not break PostHog, Vercel Analytics, Tally embed
- [ ] Optional: 21st test in one day → daily limit message
- [ ] Optional: `error.tsx` visual check

### Full flow

- [ ] Sign in → add test with preset → check cluster filter → save
- [ ] Results overview: ClusterRings, confidence chips, scoring tooltip
- [ ] Drill-down: sub-category groups, RangeBar, reference range, evidence toggle, priority recommendations
- [ ] Edit a saved test → entry form prefills → save returns to results
- [ ] Delete a saved test → returns to dashboard, test removed
- [ ] Trends: dashboard cluster trend chart + drill-down marker trend chart populate across ≥ 2 tests
- [ ] Mobile at 375px — no layout breaks
- [ ] Both disclaimers verbatim (footer + drill-down banner)

### Clinics funnel

- [ ] Landing "For clinics" CTA → `/clinics`
- [ ] Header link visible at ≥ sm breakpoint, hidden on mobile (footer link still works)
- [ ] `/clinics` Tally embed loads (or mailto fallback when env var unset)
- [ ] PostHog captures pageview on `/clinics`

---

_Last updated: 2026-05-28_
