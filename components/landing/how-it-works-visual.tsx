import { CLUSTER_CONFIG } from "@/lib/clusters";

const RADIUS = 28;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function EntryFieldVisual() {
  return (
    <div className="rounded-lg border border-border bg-[var(--surface-elevated)] p-3">
      <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
        Marker
      </p>
      <p className="mt-1 text-sm font-medium text-foreground">ApoB</p>
      <div className="mt-3 flex items-center justify-between rounded-md border border-border bg-card px-3 py-2">
        <span className="text-base font-semibold tabular-nums tracking-tight text-foreground">
          0.72
        </span>
        <span className="text-xs text-muted-foreground">g/L</span>
      </div>
    </div>
  );
}

function RangeVisual() {
  const valuePosition = 56;
  const optimalLeft = 35;
  const optimalRight = 75;

  return (
    <div className="rounded-lg border border-border bg-[var(--surface-elevated)] p-3">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-medium text-foreground">ApoB</p>
        <p className="text-xs font-medium tabular-nums text-foreground/80">
          0.72 g/L
        </p>
      </div>
      <div className="relative mt-4 h-2">
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-foreground/[0.10]" />
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[var(--status-optimal)]/30 ring-1 ring-inset ring-[var(--status-optimal)]/45"
          style={{
            left: `${optimalLeft}%`,
            width: `${optimalRight - optimalLeft}%`,
          }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={{ left: `${valuePosition}%` }}
        >
          <div className="size-3 -translate-x-1/2 rounded-full border-2 border-card bg-[var(--status-optimal)] ring-1 ring-foreground/20" />
        </div>
      </div>
      <p className="mt-3 text-[11px] font-medium text-[var(--status-optimal-text)]">
        Inside the optimal band.
      </p>
    </div>
  );
}

function ClusterRingVisual() {
  const config = CLUSTER_CONFIG.longevity;
  const score = 78;
  const offset = CIRCUMFERENCE * (1 - score / 100);
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-[var(--surface-elevated)] p-3">
      <div className="relative size-16 shrink-0">
        <svg className="size-16 -rotate-90" viewBox="0 0 72 72" aria-hidden="true">
          <circle
            cx="36"
            cy="36"
            r={RADIUS}
            fill="none"
            stroke="var(--border)"
            strokeWidth="5"
          />
          <circle
            cx="36"
            cy="36"
            r={RADIUS}
            fill="none"
            stroke={config.accentColor}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-base font-semibold tabular-nums text-foreground">
            {score}
          </span>
        </div>
      </div>
      <div className="min-w-0">
        <p
          className="text-sm font-semibold tracking-tight"
          style={{ color: config.accentText }}
        >
          {config.displayName}
        </p>
        <p className="text-[11px] font-medium text-muted-foreground">
          12 markers entered
        </p>
      </div>
    </div>
  );
}

const STEPS = [
  {
    title: "Enter your values",
    body: "Type marker values from any blood panel.",
    visual: <EntryFieldVisual />,
  },
  {
    title: "See where each one sits",
    body: "Every value is scored against its optimal range.",
    visual: <RangeVisual />,
  },
  {
    title: "Read it cluster by cluster",
    body: "Four outcomes. Each scored from its markers.",
    visual: <ClusterRingVisual />,
  },
];

export function HowItWorksVisual() {
  return (
    <section
      aria-labelledby="how-heading"
      className="mx-auto w-full max-w-6xl px-4 py-24 md:py-32"
    >
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          How it works
        </p>
        <h2
          id="how-heading"
          className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
        >
          Three steps to a real reading.
        </h2>
      </div>

      <ol className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3 md:gap-6">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--card-shadow)]"
          >
            <span
              aria-hidden="true"
              className="text-xs font-semibold tabular-nums uppercase tracking-[0.18em] text-muted-foreground"
            >
              Step {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {step.body}
            </p>
            <div className="mt-6">{step.visual}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}
