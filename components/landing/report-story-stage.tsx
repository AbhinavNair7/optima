"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { buttonVariants } from "@/components/ui/button";
import type { StoryReading, StoryRing, StoryRow } from "@/lib/landing/story-data";
import { CLUSTER_ORDER } from "@/lib/clusters";
import { STORY_PIN_QUERY } from "@/lib/landing/story-gate";
import type { Cluster } from "@/lib/types";
import { cn } from "@/lib/utils";

// Progress at which each chapter (hero, then the four steps) takes over the sentence column.
const CHAPTER_AT = [0, 0.08, 0.2, 0.38, 0.7];
const HEADER_HEIGHT = 64;

const DOT_CLASS: Record<Cluster, string> = {
  longevity: "bg-[var(--cluster-longevity)]",
  physical: "bg-[var(--cluster-physical)]",
  mind: "bg-[var(--cluster-mind)]",
  aesthetics: "bg-[var(--cluster-aesthetics)]",
};

const ARC_CLASS: Record<Cluster, string> = {
  longevity: "stroke-[var(--cluster-longevity)]",
  physical: "stroke-[var(--cluster-physical)]",
  mind: "stroke-[var(--cluster-mind)]",
  aesthetics: "stroke-[var(--cluster-aesthetics)]",
};

const FLAG: Record<Exclude<StoryReading["status"], "optimal">, { label: string; band: string; text: string }> = {
  over: {
    label: "Above optimal",
    band: "bg-[var(--status-over-bg)]",
    text: "text-[var(--status-over-text)]",
  },
  suboptimal: {
    label: "Suboptimal",
    band: "bg-[var(--status-suboptimal-bg)]",
    text: "text-[var(--status-suboptimal-text)]",
  },
};

type Props = {
  rows: StoryRow[];
  rings: StoryRing[];
  dates: { first: string; firstMonth: string; retest: string; retestMonth: string };
};

// The static story (phones, short screens, reduced motion, no JavaScript) is one column with sentences
// beside their pictures: steps 1 and 2, the report, steps 3 and 4, then the rings. These orders only
// apply while the column parents use `display: contents`.
const STEP_ORDER = ["order-2", "order-3", "order-5", "order-6"];

const CHAPTER_CLASS = cn(
  "story-pinned:[grid-area:1/1] story-pinned:self-center",
  "story-pinned:transition-[opacity,translate] story-pinned:duration-250 story-pinned:ease-out",
  "story-pinned:pointer-events-none story-pinned:translate-y-2.5 story-pinned:opacity-0",
  "story-pinned:data-[on=true]:pointer-events-auto story-pinned:data-[on=true]:translate-y-0 story-pinned:data-[on=true]:opacity-100",
);

export function ReportStoryStage({ rows, rings, dates }: Props) {
  const rootRef = useRef<HTMLElement | null>(null);
  const figRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const fig = figRef.current;
    if (!root || !fig) return;

    const query = window.matchMedia(STORY_PIN_QUERY);
    let scene: Scene | null = null;
    const sync = () => {
      if (query.matches && !scene) scene = createScene(root, fig, rows, rings);
      if (!query.matches && scene) {
        scene.revert();
        scene = null;
      }
    };
    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      scene?.revert();
    };
  }, [rows, rings]);

  const flagged = rows.filter((r) => r.first.status !== "optimal").length;
  const steps = [
    {
      label: "The report",
      say: "Your lab report gives each marker a value and a range.",
      note: "Lab ranges describe where most people sit, not where they should be.",
    },
    {
      label: "The gap",
      say: "Normal is not optimal.",
      note: `${flagged} of these ${rows.length} markers sit inside the lab range and still miss the optimal range.`,
    },
    {
      label: "The goals",
      say: "Each marker feeds every goal it affects.",
      note: "Four goals. Each one scored only on the markers that drive it.",
    },
    {
      label: "The change",
      say: "Retest, and watch every goal move.",
      note: `Same markers, ${dates.firstMonth} to ${dates.retestMonth}.`,
    },
  ];

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-heading"
      className={cn(
        "relative px-4 [--a:1] [--f:1] [--g:0] [--p:1] [--r:0]",
        "story-pinned:h-[520vh] story-pinned:[--a:0] story-pinned:[--f:0] story-pinned:[--p:0]",
      )}
    >
      <div
        className={cn(
          "mx-auto grid w-full max-w-2xl gap-12 pt-12 pb-20 md:pt-20",
          "story-pinned:max-w-6xl story-pinned:grid-cols-[5fr_6fr] story-pinned:gap-16",
          "story-pinned:sticky story-pinned:top-16 story-pinned:h-[calc(100svh-4rem)] story-pinned:items-center story-pinned:py-8 story-short:py-4",
        )}
      >
        <div className="contents story-pinned:relative story-pinned:block">
          <div className="contents story-pinned:grid">
            <div data-chapter="0" data-on="true" className={cn("order-1", CHAPTER_CLASS)}>
              <h1
                id="hero-heading"
                className="text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-balance text-foreground sm:text-5xl xl:text-[3.75rem]"
              >
                See where your bloodwork should be, not just where it is.
              </h1>
              <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
                Every marker scored against an optimal range, grouped into four goals that matter.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <Link href="/login" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
                  Read your bloodwork
                </Link>
                <Link
                  href="/methodology"
                  className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  How the scoring works
                </Link>
              </div>
            </div>

            <ol
              aria-label="How Optima reads a blood test"
              className="contents"
            >
              {steps.map((step, i) => (
                <li key={step.label} data-chapter={i + 1} data-on="false" className={cn(STEP_ORDER[i], CHAPTER_CLASS)}>
                  <p className="font-mono text-xs text-muted-foreground">
                    {i + 1} · {step.label}
                  </p>
                  <p className="mt-3 max-w-[18ch] text-2xl font-medium leading-[1.12] tracking-[-0.025em] text-foreground story-pinned:mt-4 story-pinned:text-[2.5rem] story-pinned:leading-[1.08]">
                    {step.say}
                  </p>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground story-pinned:mt-5 story-pinned:text-base">
                    {step.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <figure
          ref={figRef}
          className="contents story-pinned:relative story-pinned:m-0 story-pinned:block story-pinned:self-stretch"
        >
          <figcaption className="sr-only">
            An illustrative blood test report. {flagged} markers inside the lab range are flagged as off the optimal
            range. Each marker feeds the goals it affects, which gives four goal scores. A retest in {dates.retestMonth} raises
            every score.
          </figcaption>

          <Sheet rows={rows} rings={rings} dates={dates} />

          <p className="order-7 -mb-8 font-mono text-xs text-muted-foreground story-pinned:hidden">
            Goal scores after the retest on {dates.retest}
          </p>
          <div
            data-rings
            className="order-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 story-pinned:absolute story-pinned:inset-x-0 story-pinned:bottom-0 story-pinned:mt-0 story-pinned:opacity-0"
          >
            {rings.map((ring) => (
              <GoalRing key={ring.cluster} ring={ring} month={dates.firstMonth} />
            ))}
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden story-pinned:block">
            {rows.flatMap((row, i) =>
              row.clusters.map((cluster) => (
                <span
                  key={`${row.id}-${cluster}`}
                  data-dot
                  data-row={i}
                  data-cluster={cluster}
                  className={cn("absolute top-0 left-0 size-2 -translate-1/2 rounded-full opacity-0", DOT_CLASS[cluster])}
                />
              )),
            )}
          </div>
        </figure>
      </div>
    </section>
  );
}

function Sheet({ rows, rings, dates }: { rows: StoryRow[]; rings: StoryRing[]; dates: Props["dates"] }) {
  const grid =
    "grid grid-cols-[minmax(0,1fr)_5.5rem_6.75rem] gap-x-3 @md:grid-cols-[minmax(0,1fr)_5.5rem_5.5rem_6.75rem_2.75rem]";
  return (
    <div
      data-sheet
      className="@container order-4 rounded-xl border border-border bg-card p-4 shadow-[var(--card-shadow)] sm:p-5 story-pinned:absolute story-pinned:inset-x-0 story-pinned:top-1/2 story-pinned:origin-top story-pinned:-translate-y-1/2"
    >
      <div className="flex items-baseline justify-between gap-3 border-b border-foreground/70 pb-3 font-mono text-xs text-muted-foreground">
        <span className="hidden @sm:inline">Clinical biochemistry</span>
        <span className="ml-auto grid text-right whitespace-nowrap *:[grid-area:1/1]">
          <span className="opacity-[calc(1-var(--r))]">Collected {dates.first}</span>
          <span aria-hidden="true" className="opacity-(--r)">
            Collected {dates.retest}
          </span>
        </span>
      </div>

      <div aria-hidden="true" className={cn(grid, "border-b border-border py-2 text-xs text-muted-foreground story-short:py-1.5")}>
        <span>Test</span>
        <span>Result</span>
        <span className="hidden @md:block">Lab range</span>
        <span className="opacity-(--a)">Optima</span>
        <span className="hidden opacity-(--p) @md:block">Goals</span>
      </div>

      <ul>
        {rows.map((row) => (
          <li
            key={row.id}
            data-row={row.id}
            className={cn(grid, "items-baseline border-b border-border py-2 text-sm last:border-b-0 story-short:py-1")}
          >
            <span className="truncate text-foreground">{row.name}</span>
            <span className="grid font-mono text-sm tabular-nums *:[grid-area:1/1]">
              <span className="opacity-[calc(1-var(--r))]">
                {row.first.value} <small className="text-xs text-muted-foreground">{row.unit}</small>
              </span>
              <span aria-hidden="true" className="opacity-(--r)">
                {row.retest.value} <small className="text-xs text-muted-foreground">{row.unit}</small>
              </span>
            </span>
            <span className="col-start-1 row-start-2 font-mono text-xs text-muted-foreground @md:col-start-3 @md:row-start-1">
              <span className="@md:hidden">Lab </span>
              {row.labRange}
            </span>
            <span data-optima className="col-start-3 row-start-1 grid justify-items-start *:[grid-area:1/1] @md:col-start-4">
              <OptimaLabel reading={row.first} layer="--f" />
              {row.retest.status !== row.first.status ? (
                <OptimaLabel reading={row.retest} layer="--g" hidden />
              ) : null}
            </span>
            <span
              data-pips
              className="col-start-2 row-start-2 flex items-center gap-1 self-center opacity-(--p) @md:col-start-5 @md:row-start-1"
            >
              {CLUSTER_ORDER.map((cluster) => (
                <span
                  key={cluster}
                  data-pip={cluster}
                  className={cn(
                    "size-1.5 rounded-full",
                    row.clusters.includes(cluster) ? DOT_CLASS[cluster] : "bg-transparent",
                  )}
                />
              ))}
            </span>
          </li>
        ))}
      </ul>

      <ul
        aria-label="Goals each marker feeds"
        className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground story-pinned:hidden"
      >
        {rings.map((ring) => (
          <li key={ring.cluster} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT_CLASS[ring.cluster])} />
            {ring.name}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">Illustrative values, not a real person&apos;s results.</p>
    </div>
  );
}

function OptimaLabel({
  reading,
  layer,
  hidden = false,
}: {
  reading: StoryReading;
  layer: "--f" | "--g";
  // The retest label only appears in the pinned story, so screen readers skip it.
  hidden?: boolean;
}) {
  const progress = layer === "--f" ? "opacity-(--f)" : "opacity-(--g)";
  if (reading.status === "optimal") {
    return (
      <span aria-hidden={hidden || undefined} className={cn("py-0.5 text-xs text-muted-foreground", progress)}>
        Optimal
      </span>
    );
  }
  const flag = FLAG[reading.status];
  return (
    <span
      aria-hidden={hidden || undefined}
      className={cn("relative isolate px-1.5 py-0.5 text-xs font-medium whitespace-nowrap", flag.text)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 origin-left rounded-sm",
          flag.band,
          layer === "--f" ? "scale-x-(--f)" : "scale-x-(--g)",
        )}
      />
      <span className={progress}>{flag.label}</span>
    </span>
  );
}

function GoalRing({ ring, month }: { ring: StoryRing; month: string }) {
  const delta = ring.retest - ring.first;
  return (
    <div data-ring={ring.cluster} className="flex flex-col items-center gap-2 text-center">
      <div className="relative">
        <svg data-ring-svg viewBox="0 0 120 120" aria-hidden="true" className="size-20 xl:size-24">
          <g transform="rotate(-90 60 60)" fill="none" strokeWidth="8" strokeLinecap="round">
            <circle cx="60" cy="60" r="52" pathLength={100} className="stroke-border" />
            <circle
              data-arc
              cx="60"
              cy="60"
              r="52"
              pathLength={100}
              strokeDasharray={`${ring.retest} 100`}
              className={ARC_CLASS[ring.cluster]}
            />
          </g>
          {/* Marks the first test's score, so the retest shows how far the ring moved. */}
          <line
            data-ghost
            x1="60"
            y1="1"
            x2="60"
            y2="15"
            strokeWidth="2.5"
            strokeLinecap="round"
            transform={`rotate(${(ring.first * 3.6).toFixed(1)} 60 60)`}
            className="stroke-foreground/60"
          />
        </svg>
        <span
          data-score
          className="absolute inset-0 grid place-items-center font-mono text-xl font-medium tabular-nums text-foreground xl:text-2xl"
        >
          {ring.retest}
        </span>
      </div>
      <p className="text-sm font-medium text-foreground">{ring.name}</p>
      <p data-delta className="-mt-1.5 font-mono text-xs text-muted-foreground">
        {delta >= 0 ? "+" : ""}
        {delta} since {month}
      </p>
    </div>
  );
}

type Scene = { revert: () => void };

type Point = { x: number; y: number };

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

// The scene is a function of one number, the story's progress from 0 to 1, so any frame can be seeked.
function createScene(root: HTMLElement, fig: HTMLElement, rows: StoryRow[], rings: StoryRing[]): Scene {
  const all = <T extends Element>(selector: string) => Array.from(root.querySelectorAll<T>(selector));
  const one = <T extends Element>(selector: string, scope: ParentNode = root) => {
    const el = scope.querySelector<T>(selector);
    if (!el) throw new Error(`Report story is missing ${selector}`);
    return el;
  };

  // Tells the CSS gate the scene is running, and stops the pre-paint fallback from removing the pinned layout.
  const html = document.documentElement;
  html.dataset.story = "live";

  const chapters = all<HTMLElement>("[data-chapter]");
  const sheet = one<HTMLElement>("[data-sheet]");
  const rowEls = all<HTMLElement>("[data-row]").filter((el) => el.tagName === "LI");
  const ringsEl = one<HTMLElement>("[data-rings]");
  const ringEls = rings.map((ring) => {
    const el = one<HTMLElement>(`[data-ring="${ring.cluster}"]`, ringsEl);
    return {
      ring,
      arc: one<SVGCircleElement>("[data-arc]", el),
      ghost: one<SVGLineElement>("[data-ghost]", el),
      score: one<HTMLElement>("[data-score]", el),
      delta: one<HTMLElement>("[data-delta]", el),
      svg: one<SVGSVGElement>("[data-ring-svg]", el),
    };
  });
  const dots = all<HTMLElement>("[data-dot]").map((el) => {
    const row = Number(el.dataset.row);
    const cluster = el.dataset.cluster as Cluster;
    return {
      el,
      row,
      cluster,
      // Rows leave in reading order, and a row's own dots leave a beat apart.
      delay: (row / rows.length) * 0.5 + CLUSTER_ORDER.indexOf(cluster) * 0.025,
      from: { x: 0, y: 0 } as Point,
      to: { x: 0, y: 0 } as Point,
    };
  });
  let flaggedSoFar = 0;
  const flagOrder = rows.map((row) => (row.first.status === "optimal" ? -1 : flaggedSoFar++));

  const styled: (HTMLElement | SVGElement)[] = [
    sheet,
    ringsEl,
    ...rowEls,
    ...dots.map((d) => d.el),
    ...ringEls.flatMap((r) => [r.ghost, r.delta]),
  ];

  // Sheet and rings are centred together once the rings arrive. The sheet only shrinks if they cannot both fit.
  // Space between the lifted sheet and the rings. Tighter on laptop-height screens.
  const ringsGap = () => (window.innerHeight < 820 ? 24 : 40);
  let lift = { y0: 0, scale: 1, sheetTop: 0, ringsShift: 0 };
  const sheetTransform = (t: number) =>
    `translateY(${((lift.sheetTop - lift.y0) * t).toFixed(2)}px) scale(${(1 - (1 - lift.scale) * t).toFixed(4)})`;

  function measure() {
    const figH = fig.clientHeight;
    const sheetH = sheet.offsetHeight;
    const ringsH = ringsEl.offsetHeight;
    const gap = ringsGap();
    // Never shrink the sheet below 88%, so its smallest text stays readable. The gate's 640px minimum
    // height and the tighter rows on laptop-height screens keep everything inside the stage.
    const scale = Math.max(0.88, Math.min(1, (figH - ringsH - gap) / sheetH));
    const sheetTop = Math.max(0, (figH - (sheetH * scale + gap + ringsH)) / 2);
    lift = {
      y0: (figH - sheetH) / 2,
      scale,
      sheetTop,
      // Rings sit at the bottom of the figure in CSS. Move them up to just under the lifted sheet.
      ringsShift: sheetTop + sheetH * scale + gap - (figH - ringsH),
    };
    // Measure dot paths with the sheet in its lifted place and the rings in theirs.
    sheet.style.transform = sheetTransform(1);
    ringsEl.style.transform = `translateY(${lift.ringsShift}px)`;
    const box = fig.getBoundingClientRect();
    for (const dot of dots) {
      const pip = one<HTMLElement>(`[data-pip="${dot.cluster}"]`, rowEls[dot.row]).getBoundingClientRect();
      const ring = ringEls.find((r) => r.ring.cluster === dot.cluster)?.svg.getBoundingClientRect();
      dot.from = { x: pip.left + pip.width / 2 - box.left, y: pip.top + pip.height / 2 - box.top };
      // Land where every arc starts, at the top of the ring (radius 52 of a 120 viewBox).
      dot.to = ring
        ? { x: ring.left + ring.width / 2 - box.left, y: ring.top + ring.height * (8 / 120) - box.top }
        : dot.from;
    }
  }

  function render(p: number) {
    const chapter = CHAPTER_AT.reduce((at, t, i) => (p >= t ? i : at), 0);
    chapters.forEach((el) => (el.dataset.on = String(Number(el.dataset.chapter) === chapter)));

    // The gap: the Optima column fills in, flags swipe on one by one.
    const annotate = easeOut(clamp((p - 0.2) / 0.06));
    const flagging = clamp((p - 0.22) / 0.1);
    // The change: retest values replace the first test.
    const change = easeOut(clamp((p - 0.74) / 0.14));
    sheet.style.setProperty("--a", annotate.toFixed(3));
    sheet.style.setProperty("--r", change.toFixed(3));
    rows.forEach((row, i) => {
      const k = flagOrder[i];
      const f = k < 0 ? annotate : easeOut(clamp(flagging * 1.6 - k * 0.15));
      const statusChanges = row.retest.status !== row.first.status;
      rowEls[i].style.setProperty("--f", (statusChanges ? f * (1 - change) : f).toFixed(3));
      rowEls[i].style.setProperty("--g", (statusChanges ? change : 0).toFixed(3));
    });

    // The goals: the sheet lifts, goal pips show, dots travel to their rings and fill them.
    sheet.style.transform = sheetTransform(easeOut(clamp((p - 0.38) / 0.07)));
    sheet.style.setProperty("--p", easeOut(clamp((p - 0.4) / 0.05)).toFixed(3));
    const ringsIn = easeOut(clamp((p - 0.4) / 0.06));
    ringsEl.style.opacity = ringsIn.toFixed(3);
    ringsEl.style.transform = `translateY(${(lift.ringsShift + (1 - ringsIn) * 16).toFixed(2)}px)`;

    const travel = clamp((p - 0.44) / 0.22);
    const landed = new Map<Cluster, number[]>();
    for (const dot of dots) {
      const t = clamp((travel - dot.delay) / 0.42);
      const e = easeInOut(t);
      dot.el.style.transform = `translate(${(dot.from.x + (dot.to.x - dot.from.x) * e).toFixed(1)}px, ${(dot.from.y + (dot.to.y - dot.from.y) * e).toFixed(1)}px)`;
      dot.el.style.opacity = t <= 0 || t >= 1 ? "0" : Math.min(1, t / 0.1, (1 - t) / 0.15).toFixed(3);
      landed.set(dot.cluster, [...(landed.get(dot.cluster) ?? []), easeOut(t)]);
    }

    ringEls.forEach(({ ring, arc, ghost, score, delta }) => {
      const parts = landed.get(ring.cluster) ?? [];
      const filled = parts.length ? parts.reduce((a, b) => a + b, 0) / parts.length : 1;
      const shown = change > 0 ? ring.first + (ring.retest - ring.first) * change : ring.first * filled;
      arc.setAttribute("stroke-dasharray", `${shown.toFixed(2)} 100`);
      score.textContent = String(Math.round(shown));
      ghost.style.opacity = change.toFixed(3);
      delta.style.opacity = change.toFixed(3);
    });
  }

  const progressNow = () => {
    const box = root.getBoundingClientRect();
    // The stage is stuck below the header for the section height minus the visible area under the header.
    return clamp((HEADER_HEIGHT - box.top) / (box.height - (window.innerHeight - HEADER_HEIGHT)));
  };

  // A light lag on the picture so it feels physical. The scroll itself is never altered.
  let target = progressNow();
  let current = target;
  let frame = 0;
  const tick = () => {
    current += (target - current) * 0.16;
    if (Math.abs(target - current) < 0.0005) current = target;
    render(current);
    frame = current === target ? 0 : requestAnimationFrame(tick);
  };
  const onScroll = () => {
    target = progressNow();
    if (!frame) frame = requestAnimationFrame(tick);
  };
  let disposed = false;
  let setupFrame = 0;
  const setup = () => {
    if (disposed) return;
    measure();
    target = current = progressNow();
    render(current);
  };

  // Keyboard users tabbing into the hero links are taken back to the hero, where the links are visible.
  const onFocusIn = (event: FocusEvent) => {
    const chapter = (event.target as HTMLElement).closest<HTMLElement>("[data-chapter]");
    if (chapter?.dataset.chapter === "0" && current >= CHAPTER_AT[1]) {
      window.scrollTo({ top: window.scrollY + root.getBoundingClientRect().top - HEADER_HEIGHT, behavior: "instant" });
      target = current = 0;
      render(0);
    }
  };

  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(setupFrame);
    setupFrame = requestAnimationFrame(setup);
  });
  resize.observe(fig);
  window.addEventListener("scroll", onScroll, { passive: true });
  root.addEventListener("focusin", onFocusIn);
  void document.fonts.ready.then(setup);
  setup();

  const testWindow = window as Window & { optimaStory?: { jump: (p: number) => void } };
  if (process.env.NODE_ENV !== "production") {
    testWindow.optimaStory = {
      jump: (p: number) => {
        target = current = p;
        render(p);
      },
    };
  }

  return {
    revert() {
      // A queued setup (resize frame or fonts) must not repaint the static story after this.
      disposed = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(setupFrame);
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      root.removeEventListener("focusin", onFocusIn);
      delete testWindow.optimaStory;
      delete html.dataset.story;
      styled.forEach((el) => el.removeAttribute("style"));
      // The static story shows the retest, so restore from props rather than a DOM snapshot.
      ringEls.forEach(({ ring, arc, score }) => {
        arc.setAttribute("stroke-dasharray", `${ring.retest} 100`);
        score.textContent = String(ring.retest);
      });
      chapters.forEach((el) => (el.dataset.on = String(el.dataset.chapter === "0")));
    },
  };
}
