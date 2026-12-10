# Design Reference — Optima

Attach this at the start of any design or frontend session for full context.

---

## Aesthetic direction

Clinical-trustworthy, not sterile. Calm white surfaces, tight typography, colour only where it carries meaning. Closer to a medical report than a wellness app. Reference: Function Health, Levels, Inside Tracker.

**Typography**
- Inter with feature settings `cv11 ss01 ss03`
- Numbers always `tabular-nums`
- Section labels: `text-xs font-semibold uppercase tracking-wide text-muted-foreground`
- Body: `text-sm leading-6 text-foreground/80`
- Bold only signals importance, never decoration

**Colour**
- Semantic tokens only (`--status-optimal`, `--status-suboptimal`, `--status-over`, `--tier-1-bg`, etc.)
- Cluster accents confined to page headers (background tint + matching text)
- Status colours never decorative — only tied to actual data state
- `bg-foreground/[0.10]` for tracks and structural rules on any surface (never `bg-muted` for structural elements — invisible on sunken surfaces)

**Surfaces**
- Cards: `border border-border bg-card shadow-[var(--card-shadow)]` — not `ring-1`
- Sunken/expanded panels: `bg-[var(--surface-sunken)]/40`
- Dense list sections: dividers only, no card chrome per row

**Motion**
- CSS animations only, no Framer Motion
- Expand/collapse: `animate-in fade-in-0 slide-in-from-top-1 duration-200`
- Recharts full charts: `animationDuration={400} animationEasing="ease-out"`
- Inline sparklines: no animation
- Always respect `prefers-reduced-motion`

**Icons:** Lucide React, `size-4` default

**Copy**
- Direct, short declarative sentences
- No em dashes, semicolons, or colons in body copy
- No "we", no AI phrasing
- Action verbs on CTAs: "Add test", "See results"

---

## Component conventions

**Dense lists (20+ items):** Compact row by default (~56px), expand on tap for full detail. Never render every detail always-on.

**Filter behaviour:** Apply `hidden` via CSS, never unmount/remount. Keeps DOM stable, prevents Recharts re-init and animation flicker.

**RangeBar**
- No floating value flag (removed — was permanently misaligned)
- No lab range band on the bar (visual noise; optimum is the signal)
- Variants: `compact` (bar + dot only) and `full` (bar + dot + anchor-tick labels under optimal edges)
- Track: `bg-foreground/[0.10]`; dot colour tied to status

**MarkerSparkline**
- Pure SVG `<polyline>`, 56×16 px, no Recharts
- Stroke `var(--foreground)` 60% opacity, 1.5px; small dot on last point
- Returns `null` if fewer than 2 points

**MarkerTrendChart**
- Only in expanded detail view, height 120px (inline style — `h-30` is not a valid Tailwind class)
- Optimal band: solid fill + ring stroke, no dashed stroke
- Caption reads "Optimal for [Cluster Name]: X – Y unit" — cluster-labelled so the band is never mistaken for a universal range

**MarkerCard row layout**
```
[tier dot] [name] · [value unit] · [status pill] · [compact bar] · [sparkline] · [chevron]
```
Expanded panel order: cluster-variant note (if applicable) → full range bar → rationale → evidence → description → trend chart → reference dl  
Reference dl contains only: Lab reference / Converted value / Evidence tier (no duplicates)

**Subcategory headers:** Name (left) + `X markers · Y need attention` summary (right), thin divider below

**NextSteps / Recommendations:** Top 3 missing T1 markers as rows with one-line rationale (from `markers.json`), "Show all" defaulted closed, tier legend as single muted line, primary CTA "Add new test" → `/tests/new`

**Confidence badge (cluster drill-down header):** Wrapped in a Popover (same pattern as ClusterRingsCard info icon). Badge has `cursor-help` + dotted underline to signal interactivity. Popover copy: "{Label}. {CONFIDENCE_CONFIG description}. Confidence rises as you enter more of the essential markers for this cluster."

---

## Landing page conventions

**Section cadence (vertical rhythm)**
- Hero: `pt-16 pb-20 sm:pt-20 sm:pb-24 md:pt-28 md:pb-28`
- Body sections (problem, how-it-works, product tour, why-different, who-its-for, trust-methodology): `py-24 md:py-32`
- Thin dividers (trust strip): `py-5 md:py-4`
- Closing CTA: `pt-16 pb-28 md:pt-20 md:pb-32`
- One drumbeat for all body sections. Do not introduce variant cadence per section.

**Hero typography**
- H1: `text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem]`, `font-semibold`, `tracking-[-0.025em]` (lg: `-0.03em`), `leading-[1.05]` (lg: `1.02`). No serif — Inter only, lean on size + tracking for editorial weight.
- Eyebrow label: `text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground`
- Subline: `text-base md:text-lg leading-7 md:leading-8 text-muted-foreground`, `max-w-xl`
- Closing CTA H2: `text-4xl md:text-5xl tracking-[-0.025em] leading-[1.05]` (one notch below hero)

**Section header pattern (every body section)**
```
<eyebrow uppercase 0.18em>      e.g. "How it works"
<h2 text-3xl md:text-4xl semibold tracking-[-0.02em]>
<optional subline text-base md:text-lg>
```
Left-aligned, `max-w-2xl space-y-3`. Closing CTA is the only centered heading.

**Hero / login rings panel (`LandingClusterRings`)**
- Each tile is `flex flex-col items-center text-center` — ring on top, label under. Horizontal-inside-tile layouts overflow on narrow widths (e.g. "Think Sharper" at md break) and were removed.
- Ring sizes: `size-16` mobile, `size-[4.5rem]` from sm. Label `text-[13px] sm:text-sm`.
- Linkless by design — the real `ClusterRingsCard` deep-links to `/tests/[id]/[cluster]` which do not exist for unauthenticated visitors. Landing visual is a sibling, not a fork.
- Reuses `.ring-draw` CSS animation + `CLUSTER_CONFIG` colour tokens for visual parity with the dashboard `RingGauge`.

**Cluster colour usage on landing**
- Cluster identity colours appear ONLY inside product visuals (`LandingClusterRings`, `ProductTour` marker dots, the report story rings and goal pips).
- Section chrome (cards, borders, eyebrow labels) stays neutral: `border-border`, `bg-card`, `text-muted-foreground`.
- Accent gold (`--accent`) is reserved — no decorative use on the landing.

**Site chrome**
- `SiteHeader` is a client component with scroll-aware border (`data-scrolled="true"` triggers `border-b border-border/60 bg-background/85 backdrop-blur`; default is transparent border + lighter backdrop). Brand mark is a 1.5px primary dot + "Optima" wordmark.
- `SiteFooter` is a 3-column grid (Brand+tagline / Product / Company) with a bottom bar carrying the disclaimer and copyright. Sits on `bg-[var(--surface-sunken)]/40`.

**Demo data for landing visuals**
- All landing demo data lives in [`lib/landing/demo-data.ts`](../lib/landing/demo-data.ts) — `LANDING_RINGS`, `LANDING_MARKERS`, `LANDING_TREND`. The report story uses [`lib/landing/story-data.ts`](../lib/landing/story-data.ts), scored by the real engine. Do not hardcode demo data inside section components.

---

## Decision log

| Decision | Why |
|---|---|
| Removed floating RangeBar value flag | Flag used `−translateX(25%)` while connector used `−translateX(50%)` — pointer never sat over its target. Removed; value shown in row text instead. |
| Track is `bg-foreground/[0.10]` | `bg-muted` is invisible on `--surface-sunken` backgrounds (same perceived brightness). Foreground-based opacity reads on any surface. |
| Removed "Missing" filter pill | `scoreCluster` only returns entered markers, so `not_entered` count is always 0. Was dead UI. |
| Lab range band removed from bar | Product premise is "ignore the lab range, look at the optimum." Showing both bands split attention. Lab range still in expanded dl. |
| CSS-hide filtering | Unmounting + remounting triggers Recharts re-init and expand animations — perceived lag on rapid filter clicks. `hidden` keeps DOM stable. |
| Compact row default | 20 markers × ~250px = ~5000px scroll. Single-line rows cut page height 5× while preserving all detail behind expand. |
| Optimal range removed from dl | Already shown as anchor-tick labels on the full range bar — duplication. |
| Evidence banner demoted to footnote | Coloured banner block between header and markers added visual weight with no new information. Single muted line under recommendations. |
| Card primitive uses `border + shadow-[var(--card-shadow)]` | shadcn default `ring-1 ring-foreground/10` was inconsistent with inline shadow classes elsewhere. Unified to single token. |
| Subcategory headers show aggregate counts | Raw `<h2>` forced scanning every row to assess a group. One-liner summary (`2 need attention`) gives instant signal. |
| Top-3 recommendations with rationale | Flat chip wall of all missing markers was unscannable and untriaged. Top 3 by tier with one-line rationale makes next action obvious. |
| `height: 120` inline on MarkerTrendChart | `h-30` is not a valid Tailwind v4 class — Recharts `height` prop requires a number anyway. |
| Cluster-variant note in expanded MarkerCard | 6 markers (Ferritin, TSAT, IGF-1, Testosterone, Omega-3 Index, Active B12) have different optima per cluster. Without a note, the same value appearing as Optimal in one cluster and Suboptimal in another looks like a bug. Shown only when `hasClusterVariantOptima` is true — not on the 29 universal-optimum markers. |
| Trend chart caption cluster-labelled | "Optimal 30–200 ng/mL" implied a universal range. Now reads "Optimal for Live Longer: 30–200 ng/mL" to anchor the displayed band to its cluster. |
| Confidence badge popover on drill-down header | Badge previously had no inline explanation. Users arriving via deep-link never saw the overview popover that defines Provisional/Indicative/Solid. Wrapped badge in same Popover pattern used on the overview page. |
