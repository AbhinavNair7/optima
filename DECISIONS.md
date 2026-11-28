# DECISIONS

Key product and technical decisions with rationale. Append new entries as decisions are made.

---

## Nov 2026 — App renamed to Optima

**Decision:** The product is called "Optima" everywhere. Supersedes the May 2026 naming entry below.
**Reason:** Laive Health is reserved for a separate product. Optima was this app's original name.

---

## May 2026 — App name

**Decision:** App name confirmed as "Laive Health". Short form "Laive" used in logos and headers (site-header, site-footer). Full form "Laive Health" used in page titles, body copy, metadata, and legal pages.
**Reason:** Final name confirmed during product review, 2026-05-26.

---

## May 2026 — Cluster display names

**Decision:** Display names are "Live Longer", "Move Freely", "Think Sharper", "Look Better". Internal code IDs stay `longevity`, `physical`, `mind`, `aesthetics`.
**Reason:** User-facing names should be benefit-oriented, not clinical labels. Code IDs stay stable regardless of branding changes.

---

## May 2026 — No state management library

**Decision:** useState and Supabase server actions only. No Zustand, Redux, Jotai, React Query.
**Reason:** v1 is simple enough that global state is unnecessary. Adding a state library adds complexity with no benefit at this scale.

---

## May 2026 — Engine tests, no UI tests

**Decision:** vitest for `/lib/engine/` and `/lib/utils/` only. No component or UI tests.
**Reason:** The scoring engine is pure business logic — silent bugs here corrupt all results. Unit tests are fast and catch regressions. UI tests add setup time with low v1 ROI; replace with manual testing + mobile pass.

---

## May 2026 — Supabase cloud from day one (not local)

**Decision:** Create a free Supabase cloud project before starting the build. Use it for local development pointing to the cloud instance via `.env.local`.
**Reason:** The entire stack is built around Supabase auth and RLS. Mocking Supabase locally and retrofitting later adds more work than a 5-minute account setup. Free tier is sufficient for v1 and early user testing.

---

## May 2026 — No Vercel until MVP is working locally

**Decision:** Get the full flow working on localhost first. Deploy to Vercel only at T5.4.
**Reason:** Fastest feedback loop. Vercel deploy is the last step, not the first.

---

## May 2026 — Manual entry only, no PDF/image upload

**Decision:** Users type in their values. No file parsing.
**Reason:** PDF/image parsing is unreliable across lab formats and adds significant complexity. The core value is the interpretation layer, not the data ingestion. v2 can add upload.

---

## May 2026 — 4 clusters, Tier 1 markers only for v1

**Decision:** Only Tier-1 markers implemented in v1 (approx. 25–35 markers). Tier-2 and Tier-3 available as display context but not scored.
**Reason:** Tier-1 markers represent the highest-evidence, highest-value signal. Shipping a focused, high-quality product is better than a sprawling one.

## May 2026 — Latest stable framework

**Decision:** Use the latest stable Next.js and shadcn releases where possible instead of pinning to an older fixed framework version.
**Reason:** The build should stay current when the latest release is compatible. Keep TypeScript strict, App Router, Supabase, Tailwind, shadcn, and no state libraries.

---

## May 2026 — Supabase current key names

**Decision:** Use Supabase Project URL plus Publishable key in docs and env vars. The env var is `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
**Reason:** Supabase now treats `anon` as the legacy public key name. RLS still uses Postgres roles named `anon` and `authenticated`, but app configuration should use the current Publishable key wording.

---

## May 2026 — Next.js Proxy naming

**Decision:** Use `proxy.ts` for the request-time auth refresh layer on Next.js 16.
**Reason:** Next.js 16 renamed Middleware to Proxy while keeping the same underlying purpose. New code should follow the installed framework convention.

---

## May 2026 — Supabase email OTP auth

**Decision:** Sign-in uses same-browser email OTP codes, not magic links or `/auth/callback`.
**Reason:** Magic links can open in a different browser or device. Email OTP verification sets the session in the browser where the user entered the code.

---

## May 2026 — Entry form: marker category label provenance confirmed

**Decision:** The `category` field on each marker row (displayed as a small grey label, e.g. "Iron Panel", "Kidney Function", "Liver Function") stays in v1. No change needed.
**Provenance:** Standard lab panel groupings used universally across UK and international blood labs. The label maps to the same categories the user sees on their actual lab report. Not invented, not clinical claims.
**Reason to keep:** Useful reference — lets the user match the marker to where it appears on their lab report. Does not conflict with the new cluster tag pills (which answer "which goals does this affect?") or the description toggle (which answers "what is this marker?").

---

## May 2026 — v1 results visualisation: keep radar

**Decision:** Radar chart kept for v1. Will be replaced in v2 alongside the full visual redesign.
**Reason:** Current marker count (≤8 per cluster) works fine with radar. Replacing the chart type in isolation gives marginal gain. Doing it as part of a full visual overhaul in v2 gives a better result with less fragmentation.

**Superseded by 2026-05-21 entries below.** Radar has been removed from the product. The overview uses ClusterRings. The drill-down uses value range bars.

---

## May 2026 — Tier-weighted cluster scoring

**Decision:** Tier weighting confirmed for v1. T1 markers count more toward the cluster score than T2/T3. Suggested weights: T1 = 3 points, T2 = 2 points, T3 = 1 point (cluster score = weighted average). User confirms exact weights at Chunk 5 before implementation.
**Reason:** Higher-evidence markers (T1) should carry more signal weight in the cluster score. A flat average dilutes the score with lower-tier markers.
**Implementation:** Agent asks user to confirm or adjust weights at the start of Chunk 5, records the answer here, then updates `scoreCluster` in `/lib/engine/score.ts`.

**Superseded by 2026-05-21 entry below.**

---

## May 2026 — Where to log optional follow-ups

**Decision:** Use `docs/DEFERRED.md` for known gaps, optional tests, manual QA checklists, and v1.x tighten-ups. Use this file (`DECISIONS.md`) only for choices already made.
**Reason:** Keeps decisions distinct from “maybe later” work so agents and humans do not confuse accepted v1 behaviour with open product decisions.

---

## May 2026 — v2 roadmap (out of scope for v1)

Items confirmed as v2 targets. Do not build until v1 is shipped.

| Item | Why deferred |
|---|---|
| Review `description` and `studySummary` fields against primary sources | Fast to ship now, but these fields are more interpretive and should be tightened later |
| Full visual redesign (premium consumer-health quality) | v1 gets a quality pass; full redesign is v1.5 / v2 |
| Trend view across multiple tests | Requires chart-over-time work and data model extension |
| Edit and delete a saved test | Not blocking v1 value; adds complexity |
| Settings page | No settings needed for v1 feature set |
| Onboarding flow | Nice-to-have; users can self-onboard on v1 |
| PDF / image upload (auto-fill from lab report) | High complexity, low v1 priority |
| New markers beyond current source-of-truth | Requires source-of-truth extension first |
| Payments / Stripe | Not in v1 |
| Analytics beyond Vercel Analytics | Not in v1 |

---

## 2026-05-21 — Chunk 5 scoring decisions (supersedes earlier scoring and radar entries)

**Decision:** All scoring and visualisation decisions resolved before Chunk 5 implementation. Recorded in `DECISIONS.md` (2026-05-21 entry below) and `docs/V1-ARCHIVE.md`.

**Per-marker scoring formula (two-sided markers):**
Band model replaces midpoint-decay. Value anywhere inside [min, max] scores 100. Let w = max − min. Outside: `clamp(round(100 × (1 − distance / w)), 0, 100)`. Score reaches 0 at exactly one range-width past each edge. Guard required for w = 0.
Reason: The old midpoint model penalised values that were inside the optimum range but not exactly at the centre. The band model is simpler, more intuitive, and rewards being within the goal range rather than chasing a midpoint.

**Per-marker scoring formula (one-sided markers):**
Verify current implementation before changing. If max-only already scores 100 at/below max and decays above, leave untouched.

**Tier weights (exact, confirmed):**
T1 = 4, T2 = 2, T3 = 1. Supersedes the T1=3 suggestion from the earlier entry.
Reason: Stronger differentiation between high-evidence and lower-evidence markers. T1 carries 4× the signal of a T3 marker.

**Cluster aggregation:**
Weighted average over entered markers only. Zero entered markers → no-data state, not a score of 0.
Reason: Penalising users for not entering all markers creates perverse incentives and misleads.

**Confidence chip (new feature):**
Per-cluster chip showing T1 coverage: Provisional (< 1/3), Indicative (1/3–2/3), Solid (> 2/3). Zero markers entered → no-data empty state (not Provisional). Does not change the numeric score.
Reason: Gives users honest signal about how much to rely on the score before they have entered all Tier-1 markers.

**Results visualisation, superseded after design review:**
Overview: ClusterRings card, four tappable ring tiles, one per cluster score. No radar remains in the product.
Drill-down: per-marker value range bars inside marker rows. The 0–100 marker score is secondary metadata, not the bar itself.
Reason: Rings make the four cluster scores clearer on the front screen. Value range bars show what matters in drill-down: where the entered blood value sits against the optimum range.

**Parked to Chunk 8:**
Range bar showing optimum vs reference range in drill-down. Aspirational field in markers.json left unused.

---

## 2026-05-23 — Routing: protected-prefix model replacing public-prefix model

**Decision:** `proxy.ts` passes a `PROTECTED_PATH_PREFIXES` list (`["/dashboard", "/tests"]`) to `refreshSupabaseSession`. Everything not in that list is public. Previously, the proxy passed a `PUBLIC_PATH_PREFIXES` list and required auth everywhere else.
**Reason:** Adding a public landing page at `/` would have required `/` in the public list, but `startsWith("/")` matches all paths. Inverting to protected-prefix is more explicit and easier to extend.
**Effect:** `/dashboard` and `/tests/*` require auth (unauth → `/login`). All other paths are public. Authenticated users on `/` or `/login` redirect to `/dashboard`.

---

## 2026-05-23 — Dashboard moved from `/` to `/dashboard`

**Decision:** The authenticated dashboard page is now at `/dashboard` (`app/(app)/dashboard/page.tsx`). The landing page takes `/` (`app/page.tsx`).
**Reason:** Public marketing page needs `/`. Authenticated app gets a stable named route.
**Updated:** Authenticated dashboard navigation, post-OTP redirect (`lib/actions/email-otp.ts`), delete-test redirect (`lib/actions/tests.ts`), and dashboard revalidation references use `/dashboard`. Public homepage links still use `/`.

---

## 2026-05-23 — Disclaimer constants extracted to `/lib/disclaimers.ts`

**Decision:** Both verbatim disclaimer strings extracted to `lib/disclaimers.ts` and imported in `components/app-footer.tsx`, `app/(app)/tests/[id]/[cluster]/page.tsx`, and the new `components/landing/landing-footer.tsx`.
**Reason:** Landing page footer required the same two disclaimers as the app. Single source prevents drift.

---

## 2026-05-23 — Landing page: CSS-only scroll-reveal, no Framer Motion

**Decision:** Scroll-reveal animations on the landing page use a `Reveal` client component backed by `IntersectionObserver` and CSS transitions defined in `globals.css`. `framer-motion` is not installed and was not added.
**Reason:** No new npm dependencies unless already in `package.json`. CSS transitions are sufficient for simple fade/slide-up entrance effects.

---

## 2026-05-23 — Login page copy and sign-out redirect

**Decision:** `/login` uses neutral "Continue with email" copy for both new and returning users. The page keeps the existing email OTP flow and adds landing-style visual framing. Signing out redirects to `/`, the public homepage.
**Reason:** The same OTP flow handles account creation and returning access, so "Sign in" alone was ambiguous. Redirecting to `/dashboard` after sign-out would immediately hit the protected-route redirect and send the user back to `/login`.

---

## 2026-05-24 — PostHog adopted for product analytics (supersedes "no PostHog" rule)

**Decision:** PostHog (`posthog-js`) added for product analytics, autocapture, pageview tracking, and masked session replay. Provider lives at `components/analytics/posthog-provider.tsx` and mounts in the root layout.
**Supersedes:** the earlier CLAUDE.md rule "Do not add Sentry, PostHog, Resend, or Stripe for v1." Sentry and Stripe remain out. Resend remains out as an npm dependency (OTP email delivery is configured at the Supabase Auth SMTP layer, not in app code).
**Reason:** Vercel Analytics shows traffic shape but not behavior. PostHog adds funnel + session-replay visibility, which is needed once real users are on the live URL.
**Privacy:** Sensitive UI elements opt out of session recording via `data-ph-mask`. CSP in `next.config.ts` allows only `us.i.posthog.com` and `us-assets.i.posthog.com`.

---

## 2026-05-24 — Strict security headers via `next.config.ts`

**Decision:** `next.config.ts` ships a strict Content-Security-Policy, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin` on every response. CSP allowlists Supabase, Vercel, and PostHog origins.
**Reason:** The app is live and accepts user input. Default-deny CSP plus framing/MIME hardening cuts the most common script-injection and clickjacking vectors.
**Effect:** Any new third-party iframe, script, or fetch target must be added to the CSP allowlist in `next.config.ts` or it will be blocked at runtime.

---

## 2026-05-24 — Sonner for toasts, lucide-react for icons

**Decision:** `sonner` is the toast library (shadcn `<Toaster />` mounted globally). `lucide-react` is the icon library. No bespoke toast or icon code.
**Reason:** Both are the shadcn-recommended defaults. Locking the choice prevents drift to multiple toast/icon systems.

---

## 2026-05-25 — Cluster results page redesign

**Decision:** Cluster drill-down upgraded with a confidence-explanation `Popover`, a priority-recommendations block, and a per-status summary at the top.
**Reason:** Users were reading the rings and bouncing without acting. The redesign surfaces what to do next, in priority order, without changing the underlying scoring.
**Scope:** Visual + IA only. No change to scoring formulae or status logic.

---

## 2026-05-26 — Edit and delete saved tests (supersedes v2-deferred entry)

**Decision:** `/(app)/tests/[id]/edit` route added. `components/results/test-actions.tsx` exposes edit and delete actions. Delete still uses the existing server action.
**Supersedes:** the "Edit and delete a saved test" line in the May 2026 v2 roadmap table.
**Reason:** Users wanted to fix typo entries without re-creating tests. Adds modest complexity, no scoring change.

---

## 2026-05-26 — Multi-test trends (supersedes v2-deferred entry)

**Decision:** Trend views shipped on dashboard (cluster trend chart) and drill-down (marker trend chart + sparklines). `lib/engine/trends.ts` operates on a series of saved tests and reuses `scoreCluster` from the existing engine — no parallel scoring path.
**Supersedes:** the "Trend view across multiple tests" line in the May 2026 v2 roadmap table.
**Reason:** Tracking change across panels is the highest-leverage feature on top of v1. Charts via `recharts` (already in stack).
**Data:** Loaders in `lib/results/test-data.ts` and `all-tests-data.ts`. No schema change required beyond what already existed.

---

## 2026-05-26 — Methodology, privacy, terms now full pages

**Decision:** `/methodology`, `/privacy`, and `/terms` are full content pages, not stubs.
**Reason:** Required before broadening distribution. Methodology in particular is referenced from `/clinics`, the landing page, and the cluster drill-down disclaimer.

---

## 2026-05-26 — Dev login route

**Decision:** `/dev/login` accepts a GET request and signs in with `DEV_TEST_EMAIL` / `DEV_TEST_PASSWORD` via Supabase password auth. Returns 404 unless `NODE_ENV !== "production"` and `DEV_LOGIN_ENABLED=true`.
**Reason:** Email OTP slows local iteration. The double gate (env + flag) keeps it unreachable in production.
**Risk note:** Never add `DEV_LOGIN_ENABLED=true` to Vercel. `.env.example` keeps the lines commented as a reminder.

---

## 2026-05-28 — `/clinics` partnership page + Tally inquiry form

**Decision:** Marketing-only B2B funnel shipped. New page `/app/clinics/page.tsx` with hero, capability cards, three-step "how it fits", fit list, pilot framing, embedded Tally inquiry form, and disclaimer. Landing-page teaser at `components/landing/for-clinics.tsx`. Header gains a "For clinics" link (public variant). Footer link in Product column. The inquiry form embeds Tally via `components/clinics/inquiry-form-embed.tsx`, reading `NEXT_PUBLIC_TALLY_CLINIC_FORM_ID`. When the env var is missing, the page falls back to a mailto using `lib/contact.ts`.
**Reason:** Validates B2B demand without building clinic accounts, patient invites, or multi-tenant infrastructure. Tally is the existing pattern (already used for feedback), keeps one notification stream into the existing inbox, and avoids adding Resend / a new DB table / new RLS for a marketing-funnel inquiry.
**Voice:** `/clinics` uses a slightly more formal B2B-professional register; the consumer surface stays in the direct/punchy voice.
**Out of scope:** Actual clinic accounts, patient invite flow, multi-tenant branding, pricing — deferred to phase 2 if inquiries warrant it.

---

## 2026-06-04 — Evidence citations per optimum (clarity + trust cycle)

**Decision:** Every cluster optimum in `data/markers.json` carries a `citation: { title, url }` linking the published source behind that range. The inert `evidenceRef` pointer (plumbed through scoring but never displayed) was removed from `ClusterEntry`, `ScoredMarker`, and `lib/engine/score.ts`. Sources show per-optimum as a compact "View source" link in the marker drill-down Evidence section (`components/results/marker-card.tsx`), with the full title on hover and for screen readers.
**Reason:** User feedback was that the product felt confusing and unproven ("where is the evidence?"). Linking the exact paper behind each optimal range answers that directly without changing any scoring.
**Sourcing:** 45 distinct optima researched via a web agent against the strongest available source (meta-analysis, RCT, Mendelian randomization, large cohort, or clinical guideline). Human-readable record in `docs/EVIDENCE-SOURCES.md`. `markers.json` is the source of truth for what the app displays.

---

## 2026-06-04 — Clarity-first cycle and parked product directions

**Decision:** This cycle focused on making the existing product legible and trustworthy (cluster glosses on the dashboard, optimal-vs-normal concept copy, a dismissible first-results explainer, and per-optimum evidence citations) rather than adding features. The following were evaluated and deliberately deferred. Do not build until engagement data justifies.

| Parked item | Why parked |
|---|---|
| Free-logging unscored markers (e.g. potassium) | Defensive but does not fix the core confusion problem |
| Marker library expansion incl. female sex hormones + a `sex` field | No validated signup demand yet. The `sex` field is the cheap enabler when revisited |
| Lab PDF / photo import | Confidentiality risk plus complexity, not MVP-critical |

**Reason:** MVP discipline (consumer depth first, growth before monetization). The reported problem was that users did not understand the product or trust the ranges, not that markers were missing. Adding surface area would not have moved activation. The clinic product (`/clinics`) stays a marketing funnel per the 2026-05-28 decision.

---

_Add new entries above this line._
