import { MarkerTrendChart } from "@/components/results/marker-trend-chart";
import { RangeBar } from "@/components/results/range-bar";
import { CLUSTER_CONFIG } from "@/lib/clusters";
import {
  LANDING_MARKERS,
  LANDING_TREND,
} from "@/lib/landing/demo-data";
import type { Status } from "@/lib/types";

const STATUS_PILL: Record<Status, { label: string; className: string }> = {
  optimal: {
    label: "Optimal",
    className:
      "bg-[var(--status-optimal-bg)] text-[var(--status-optimal-text)]",
  },
  suboptimal: {
    label: "Suboptimal",
    className:
      "bg-[var(--status-suboptimal-bg)] text-[var(--status-suboptimal-text)]",
  },
  over: {
    label: "Above optimal",
    className: "bg-[var(--status-over-bg)] text-[var(--status-over-text)]",
  },
  not_entered: {
    label: "Not entered",
    className: "bg-muted text-muted-foreground",
  },
};

export function ProductTour() {
  return (
    <section
      id="product-tour"
      aria-labelledby="tour-heading"
      className="mx-auto w-full max-w-6xl px-4 py-24 md:py-32"
    >
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          What you actually see
        </p>
        <h2
          id="tour-heading"
          className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-foreground md:text-4xl"
        >
          Look at any single marker.
        </h2>
        <p className="text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
          Where the value sits inside its optimal range. How it has moved over
          time.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-5 md:gap-6">
        <div className="rounded-2xl border border-border bg-card shadow-[var(--card-shadow)] md:col-span-3">
          <div className="border-b border-border px-6 py-4">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Three markers
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              From a sample longevity panel.
            </p>
          </div>
          <ul>
            {LANDING_MARKERS.map((marker, i) => {
              const pill = STATUS_PILL[marker.status];
              const cluster = CLUSTER_CONFIG[marker.cluster];
              return (
                <li
                  key={marker.name}
                  className={
                    i === 0
                      ? "px-6 py-5"
                      : "border-t border-border px-6 py-5"
                  }
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="inline-block size-2 rounded-full"
                        style={{ background: cluster.accentColor }}
                      />
                      <p className="text-sm font-semibold tracking-tight text-foreground">
                        {marker.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-medium tabular-nums text-foreground">
                        {marker.value}{" "}
                        <span className="text-muted-foreground">
                          {marker.unit}
                        </span>
                      </p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${pill.className}`}
                      >
                        {pill.label}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <RangeBar
                      value={marker.value}
                      unit={marker.unit}
                      optimum={marker.optimum}
                      status={marker.status}
                      variant="full"
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {marker.note}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--card-shadow)] md:col-span-2">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Trend over time
          </p>
          <p className="mt-1 text-sm font-semibold tracking-tight text-foreground">
            ApoB
          </p>
          <p className="text-xs text-muted-foreground">
            Optimal for Live Longer up to 0.8 g/L
          </p>
          <div className="mt-4">
            <MarkerTrendChart series={LANDING_TREND} unit="g/L" />
          </div>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            Four readings across fourteen months. Last value crossed into the
            optimal band.
          </p>
        </div>
      </div>
    </section>
  );
}
