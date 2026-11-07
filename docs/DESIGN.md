# DESIGN

## Brand direction

Calm, premium, clinical-but-modern. Target audience is affluent 30 to 50 self-payers who order private bloodwork. The product should feel closer to a premium consumer-health app than to a public-sector portal. Not gamified, not bro-science, not flashy.

Reference aesthetic. Calm premium health dashboards: tight type, quiet surfaces, colour only where it carries meaning.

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
