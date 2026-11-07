import { Brain, HeartPulse, Sparkles, Waves } from "lucide-react";

import { CLUSTER_CONFIG } from "@/lib/clusters";
import type { Cluster, ConfidenceLevel } from "@/lib/types";
import { LANDING_RINGS } from "@/lib/landing/demo-data";

const ICONS: Record<Cluster, typeof HeartPulse> = {
  longevity: HeartPulse,
  physical: Waves,
  mind: Brain,
  aesthetics: Sparkles,
};

const CONFIDENCE_LABEL: Record<ConfidenceLevel, string> = {
  provisional: "Provisional",
  indicative: "Indicative",
  solid: "Solid",
  no_data: "No data",
};

const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function LandingClusterRings() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--card-shadow)] sm:p-6">
      <div className="mb-6 flex items-baseline justify-between gap-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Example reading
        </p>
        <p className="text-[11px] text-muted-foreground">Static demo</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {LANDING_RINGS.map(({ cluster, score, confidence }, i) => {
          const config = CLUSTER_CONFIG[cluster];
          const Icon = ICONS[cluster];
          const offset = CIRCUMFERENCE * (1 - score / 100);

          return (
            <div
              key={cluster}
              className="flex min-w-0 flex-col items-center gap-3 rounded-xl border bg-[var(--surface-elevated)] px-3 py-4 text-center sm:py-5"
              style={{
                borderColor: `color-mix(in srgb, ${config.accentColor} 18%, var(--border))`,
              }}
            >
              <div className="relative size-16 shrink-0 sm:size-[4.5rem]">
                <svg
                  className="size-full -rotate-90"
                  viewBox="0 0 104 104"
                  aria-hidden="true"
                >
                  <circle
                    cx="52"
                    cy="52"
                    r={RADIUS}
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="52"
                    cy="52"
                    r={RADIUS}
                    fill="none"
                    stroke={config.accentColor}
                    strokeWidth="6"
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    className="ring-draw"
                    style={
                      {
                        "--ring-circumference": CIRCUMFERENCE,
                        "--ring-offset": offset,
                        "--ring-delay": `${i * 90}ms`,
                      } as React.CSSProperties
                    }
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-semibold tabular-nums tracking-tight text-foreground sm:text-xl">
                    {score}
                  </span>
                </div>
              </div>

              <div className="min-w-0 space-y-1">
                <div className="flex items-center justify-center gap-1.5">
                  <Icon
                    aria-hidden="true"
                    className="size-3.5 shrink-0"
                    style={{ color: config.accentText }}
                  />
                  <p
                    className="text-[13px] font-semibold tracking-tight sm:text-sm"
                    style={{ color: config.accentText }}
                  >
                    {config.displayName}
                  </p>
                </div>
                <p className="text-[11px] font-medium text-muted-foreground">
                  {CONFIDENCE_LABEL[confidence]}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
