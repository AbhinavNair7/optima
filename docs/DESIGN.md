# DESIGN

## Brand direction

Calm, premium, clinical-but-modern. Target audience is affluent 30 to 50 self-payers (Thriva, Function Health crowd). The product should feel closer to Function Health or InsideTracker than to an NHS portal. Not gamified, not bro-science, not flashy.

Reference aesthetic. Function Health, Levels, Whoop dashboard, Levels Glucose, Eight Sleep app.

## Landing page story (Dec 2026)

The landing page is the reading of one blood test. Palette, type and components below are unchanged. The story adds one pinned scroll sequence and removes the fade-up on every section.

### Brief

- **Audience.** Self-paying 30 to 50 year olds with a recent panel from Thriva, Medichecks or the NHS. Most were told "all normal". They suspect that is not the whole answer.
- **Job.** Start reading their own bloodwork (`/login`).
- **Mechanism.** A lab report of values and reference ranges becomes four goal scores against optimal ranges, and the scores move when you retest.
- **Claim.** "See where your bloodwork should be, not just where it is." (kept, it already states the mechanism)
- **Proof.** A realistic report scored by the real engine on the page. Values in `lib/landing/story-data.ts` sit inside the lab ranges in `markers.json`. Flags and ring scores come from `lib/engine/score.ts`. A test fails if the story stops being true. Labelled illustrative.
- **Metaphor.** The lab report itself, annotated. Runners-up: a tube rack sorting samples into four racks (too literal, no link to optimal ranges); a range bar where the green optimal band narrows inside the grey lab band (true, but one marker cannot show four goals; it stays in the product drill-down).

### Plan

- **Point of view.** Calm and exact, like reading your results beside a good doctor who has time.
- **Bold move.** The report is the hero picture, and it gets read in front of you. Rows are flagged, each row sends a dot to every goal it feeds, the rings fill, then the retest changes the values and the rings move. Nothing else on the page moves on its own.
- **Type.** Inter as now. Display at medium weight (the site's existing heading weight, one step lighter than before) with tight tracking. Inside the sheet only two sizes, 14px for names and values, 12px for labels, units and flags. The report's values use the existing mono stack (`--font-app-mono`), as a printout would.
- **Palette.** Existing tokens only. Canvas `--background`, sheet `--card`, ink `--foreground`, muted ink `--muted-foreground`, line `--border`. Flags use the status tokens exactly as the product does (`--status-suboptimal-*`, `--status-over-*`). Rings and dots use the cluster tokens. Status colours never touch the rings.
- **Imagery.** The product's own artefacts. A results sheet and the four cluster rings. No illustrations or photos.
- **Layout.** Pinned stage on desktop, sentence column left (5 of 11), report right (6 of 11). The static story (phones, short screens, reduced motion, no JavaScript) is one centred column, max 42rem, with each sentence beside its picture. Hero, steps 1 and 2, the report with a goal key, steps 3 and 4, then the retest rings. Section order follows the story. Report story (hero, report, gap, goals, change), then the existing proof sections (trust strip, product tour, why different, who it is for), clinics, methodology, FAQ, closing line.
- **Closing line.** "Bring your last blood test." pays off the opening picture.

### Motion

Budget level 3, one scroll story. Everything else is level 1 (hover and focus only). Value versus effort: the mechanism is a process (read, compare, group, retest) that one still picture cannot show, and the landing page is a rare visit.

| Moment | What it shows | Technique | Trigger | Fallback |
|---|---|---|---|---|
| Report at rest | The input is the report you already have | Product as hero | Load (static) | Same |
| Sentence swap | One sentence per screen, always matching the picture | Crossfade with a 10px rise, 250ms | Progress crosses 8, 20, 38 and 70% | All five shown in order |
| Flags | Normal is not optimal. Five in-range rows are off target | Highlighter swipe in status colours | Scroll 20 to 32% | Flags drawn |
| Goals arrive | The four goals are a separate reading of the same report | Sheet lifts and scales (never under 88%), Goals column of pips fades in, rings rise 16px | Scroll 38 to 46% | Pips, key and rings shown |
| Dots to rings | Each marker feeds every goal it affects (from `markers.json`) | Gather, staggered by row | Scroll 44 to 66% | Rings shown with scores |
| Rings fill | Goal score is built from those markers | Draw-on stroke plus settled number | As each ring's dots land | Final arcs |
| Retest | Values change, two flags clear and three stay, rings move. Cause and effect | Crossfade values, a tick at the first score, delta | Scroll 74 to 88% | Static step shows retest rings with the tick and delta |

- **Gate.** The `story-pinned` variant in `globals.css` needs `(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)` and `data-story` on `<html>`. 640px keeps common laptops in (a 1280×832 MacBook Air leaves about 700px of page). Below 820px tall the `story-short` variant tightens report rows and stage padding, and the rings sit 24px under the sheet instead of 40px, so the report and rings fit at full size. A tiny inline script (`lib/landing/story-gate.ts`) sets it before the story paints, so there is no layout swap. The scene marks it `live` when it starts. If it is still not live 4s after load (script bundle failed), the script removes it, so nobody scrolls past a frozen stage. Without JavaScript the attribute never appears. Outside the gate the server HTML shows the static story, with nothing hidden at load.
- **Length.** The section is 520vh, about one viewport per chapter, against the usual 220 to 260vh. Five chapters at the usual length would flick past faster than one sentence can be read.
- **Driver.** Plain `requestAnimationFrame` over one progress number, lightly smoothed. No scroll-jacking, no snapping, no new library. The scene is `render(progress)`, so any frame can be seeked in tests (`window.optimaStory.jump(p)`).
- **Easing.** Ease-out cubic for arrivals. UI transitions stay 150 to 250ms.

### References

- DeepLabel (`references/INDEX.md`). Taken: pinned stage with a step list, the page performs the method, mono labels as an annotation layer. Left: its story, layer stack and imagery.
- Coffee AI. Taken: every moving part maps to a word in the sentence beside it, restraint elsewhere. Left: its notebook drawing and structure.

## Palette

Single source of truth: `app/globals.css`. The hexes below mirror that file. Update both together when the palette changes.

Foundations.

```
Background           #FAF9F6   warm off-white
Foreground           #1A1D1F   primary text
Card / Surface       #FFFFFF   cards, inputs
Surface elevated     #FFFFFF
Surface sunken       #F1EFE9   footer / subtle insets

Primary              #1A3A52   deep teal-navy, CTAs and headers
Accent               #C9A961   muted gold, sparing use

Muted                #F5F5F0   muted background fills
Muted foreground     #5B6470   secondary text
Border / Input       #E8E8E3
Destructive          #DC2626
```

Status colours (`--status-*`).

```
Optimal     #16A34A   bg #DCFCE7   text #15803D
Suboptimal  #D97706   bg #FEF3C7   text #B45309
Over        #DC2626   bg #FEE2E2   text #B91C1C
Not entered (neutral) uses muted tokens
```

Cluster accents (`--cluster-*`).

```
Live Longer (longevity)   #7C3AED   bg #F3EEFF   text #5B21B6
Move Freely (physical)    #0F9F8E   bg #ECFDF5   text #047857
Think Sharper (mind)      #E76F51   bg #FFF7ED   text #C2410C
Look Better (aesthetics)  #D946A8   bg #FDF2F8   text #A21CAF
```

Evidence tier chips (`--tier-*`).

```
Tier 1   bg #F3EEFF   text #5B21B6
Tier 2   bg #FAF3E3   text #7A5D17
Tier 3   bg #F1EFE9   text #5B6470
```

Cards.

```
--card-shadow        0 1px 2px rgba(16,24,32,0.04), 0 4px 16px -4px rgba(16,24,32,0.06)
--card-shadow-hover  0 1px 2px rgba(16,24,32,0.05), 0 8px 24px -6px rgba(16,24,32,0.08)
--radius             0.75rem (with sm/md/lg/xl/2xl/3xl/4xl scale derived in globals.css)
```

In components, reference these via CSS variables (e.g. `text-[var(--cluster-mind-text)]`, `shadow-[var(--card-shadow)]`) rather than hard-coding the hexes.

## Typography

Font. Inter, loaded via `next/font/google` in `app/layout.tsx` and exposed as `--font-app-sans`. Mono stack falls back through SF Mono / Consolas / Menlo (see `--font-app-mono` in `globals.css`).

Scale (px).

```
xs    12
sm    14
base  16
lg    18
xl    20
2xl   24
3xl   32
4xl   48
```

Line height.

```
Tight headings      1.1
Body                1.5
UI labels           1.4
```

Tracking.

```
Headings            -0.02em
Body                0
Mono / numbers      -0.01em
```

## Spacing

4 / 8 / 12 / 16 / 24 / 32 / 48 / 64

Most layouts use 16, 24, 32, 48. Tighter spacing (4, 8, 12) for in-component padding.

## Radii

```
Input               6px
Card                12px
Button              8px
Pill / badge        999px (full)
```

## Shadows

Use sparingly. Only on hover or dialogs.

```
Subtle hover        0 1px 3px rgba(15, 27, 38, 0.06)
Dialog              0 8px 24px rgba(15, 27, 38, 0.12)
```

Flat by default. Borders, not shadows, define hierarchy.

## Buttons

```
Primary             bg Primary, text white, hover Primary hover
Secondary           bg white, border Border, text Text primary, hover bg Surface elevated
Ghost               text Text primary, hover bg Surface elevated
Destructive         bg Over, text white (rarely used)
```

Sizes. sm (32px tall), md (40px), lg (48px). md is default.

## Inputs

```
Background          Surface
Border              Border
Border focus        Primary
Text                Text primary
Placeholder         Text muted
Height              40px
Padding             0 12px
```

## Cards

```
Background          Surface
Border              1px Border
Radius              12px
Padding             24px (lg cards), 16px (compact)
```

## ClusterRings card on results page

One overview card with a 2x2 grid of tappable cluster tiles.

```
Card padding        24px
Tile padding        12px
Border              1px Border, no shadow
Radius              12px
Tile header         icon + cluster name, 12-14px medium
Ring                112px square
Score               neutral text, mono 2xl, centred
Confidence chip     neutral grey
Hover               neutral border, cursor pointer
```

Cluster identity colours:
- Live Longer: purple
- Move Freely: teal
- Think Sharper: coral
- Look Better: pink

Do not use green, amber, red, or blue on ClusterRings. Those colours are reserved for marker status on the drill-down.

## Status pills

```
Padding             2px 10px
Radius              999px
Font                12px medium
Optimal             bg Optimal bg, text Optimal
Suboptimal          bg Suboptimal bg, text Suboptimal
Over                bg Over bg, text Over
Not entered         bg Not entered bg, text Text secondary
```

## Tier badges

```
Padding             2px 8px
Radius              4px
Font                11px mono uppercase
Drill-down          single aubergine treatment
```

## Cluster pills (on marker rows)

Small chips showing which clusters a marker belongs to.
Display names used in pills. Internal IDs used in code.

```
Padding             2px 8px
Radius              999px
Font                11px medium
Live Longer         bg #E8EEF3 text #1A3A52   (internal: longevity)
Move Freely         bg #EFE9DC text #6B5A2E   (internal: physical)
Think Sharper       bg #E9EDF3 text #3D4A7A   (internal: mind)
Look Better         bg #F3EAEC text #7A3D52   (internal: aesthetics)
```

(Distinct enough to scan, muted enough to not dominate.)

## Range bars

Drill-down marker rows use value range bars.

```
Track               neutral muted
Optimum band        green
Optimal dot         green
Suboptimal dot      amber
Over dot            red
Score pill          neutral grey
Reference band      omitted until sourced referenceRange data exists
```

## Disclaimers

Footer.

```
Background          Surface elevated
Border top          1px Border
Padding             24px 32px
Font                14px Text secondary
```

Cluster page banner.

```
Background          Primary muted
Border              none
Padding             12px 16px
Radius              8px
Font                14px Text primary
Icon                info icon, Primary colour, left of text
```

## Mobile

Breakpoint. `md:` at 768px. Below 768 single column everywhere.

Cluster cards. 2x2 on desktop, 1x4 stack on mobile.

Marker entry rows. Full width on mobile, no truncation. Cluster pills wrap below the marker name if needed.

Drill-down table. On mobile, convert to cards (one per marker), not a table.

## Components to install via shadcn

```
npx shadcn@latest add button input label select checkbox card badge dialog dropdown-menu sonner separator skeleton popover calendar
```

## CSS variables

Override `globals.css` to apply the palette to shadcn tokens.

```css
:root {
  --background: 60 14% 97%;       /* #FAFAF7 */
  --foreground: 209 43% 11%;      /* #0F1B26 */
  --card: 0 0% 100%;
  --card-foreground: 209 43% 11%;
  --primary: 207 51% 21%;         /* #1A3A52 */
  --primary-foreground: 0 0% 100%;
  --secondary: 60 11% 95%;
  --secondary-foreground: 209 43% 11%;
  --muted: 60 11% 95%;
  --muted-foreground: 210 9% 40%;
  --accent: 41 47% 59%;           /* #C9A961 */
  --accent-foreground: 209 43% 11%;
  --destructive: 0 51% 47%;       /* #B33A3A */
  --destructive-foreground: 0 0% 100%;
  --border: 60 10% 89%;           /* #E5E5E0 */
  --input: 60 10% 89%;
  --ring: 207 51% 21%;
  --radius: 0.5rem;
}
```

(Claude Code, convert these hex values to exact HSL when you write the CSS. The values above are approximate.)
