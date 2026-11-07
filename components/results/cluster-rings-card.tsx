import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  HeartPulse,
  Info,
  Minus,
  Sparkles,
  Waves,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CLUSTER_CONFIG } from "@/lib/clusters";
import { cn } from "@/lib/utils";
import type { Cluster, ClusterCoverage, ClusterScore } from "@/lib/types";

const SCORING_TOOLTIP =
  "This score runs from 0 to 100. Each marker scores 100 when its value sits inside its goal-specific optimum range, and lower as the value moves outside that range. Markers with the strongest evidence count more toward the total. When the score is marked provisional, only a few of the essential markers for this goal have been entered, so treat it as a rough guide.";

const CONFIDENCE_LABELS: Record<ClusterCoverage["level"], string> = {
  provisional: "Provisional",
  indicative: "Indicative",
  solid: "Solid",
  no_data: "No data",
};

const CLUSTER_RING_CONFIG: Record<
  Cluster,
  {
    icon: typeof HeartPulse;
  }
> = {
  longevity: {
    icon: HeartPulse,
  },
  physical: {
    icon: Waves,
  },
  mind: {
    icon: Brain,
  },
  aesthetics: {
    icon: Sparkles,
  },
};

type ClusterRingResult = {
  cluster: Cluster;
  result: ClusterScore;
  coverage: ClusterCoverage;
  trend?: {
    previousScore: number | null;
    delta: number | null;
  };
};

type ClusterRingsCardProps = {
  testId: string;
  results: ClusterRingResult[];
};

function RingGauge({
  score,
  color,
  delayMs = 0,
}: {
  score: number | null;
  color: string;
  delayMs?: number;
}) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashOffset =
    score === null ? circumference : circumference * (1 - score / 100);

  return (
    <div className="relative size-32 shrink-0">
      <svg className="size-32 -rotate-90" viewBox="0 0 104 104">
        <circle
          cx="52"
          cy="52"
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth="6"
          strokeDasharray={score === null ? "3 8" : undefined}
          strokeLinecap="round"
        />
        {score !== null ? (
          <circle
            cx="52"
            cy="52"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            className="ring-draw"
            style={
              {
                "--ring-circumference": circumference,
                "--ring-offset": dashOffset,
                "--ring-delay": `${delayMs}ms`,
              } as React.CSSProperties
            }
          />
        ) : null}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {score === null ? (
          <span className="max-w-20 text-xs font-medium leading-4 text-muted-foreground">
            No data
          </span>
        ) : (
          <>
            <span className="text-3xl font-semibold tabular-nums tracking-tight text-foreground">
              {score}
            </span>
            <span className="text-[10px] leading-3 text-muted-foreground">
              out of 100
            </span>
          </>
        )}
      </div>
    </div>
  );
}

function formatDelta(delta: number) {
  if (delta > 0) return `+${delta}`;
  return delta.toString();
}

export function ClusterRingsCard({ testId, results }: ClusterRingsCardProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Cluster scores
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Four goal-specific views. Open a cluster for marker detail.
          </p>
        </div>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Explain score"
              />
            }
          >
            <Info className="size-4 text-muted-foreground" />
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="space-y-2 text-sm leading-6 text-muted-foreground"
          >
            <p>{SCORING_TOOLTIP}</p>
            <Link
              href="/methodology"
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
            >
              Full methodology
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </PopoverContent>
        </Popover>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {results.map(({ cluster, result, coverage, trend }, i) => {
            const Icon = CLUSTER_RING_CONFIG[cluster].icon;
            const clusterConfig = CLUSTER_CONFIG[cluster];
            const delta = trend?.delta;

            return (
              <Link
                key={cluster}
                href={`/tests/${testId}/${cluster}`}
                className="group min-w-0 rounded-xl border bg-card shadow-[var(--card-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--card-shadow-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2"
                style={{
                  borderColor: `color-mix(in srgb, ${clusterConfig.accentColor} 18%, var(--border))`,
                }}
              >
                <div className="flex min-h-full flex-col">
                  <div
                    className="rounded-t-xl border-b p-5"
                    style={{
                      backgroundColor: clusterConfig.accentBg,
                      borderColor: `color-mix(in srgb, ${clusterConfig.accentColor} 18%, transparent)`,
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 space-y-2">
                        <div className="flex items-center gap-2">
                          <Icon
                            className="size-4 shrink-0"
                            style={{ color: clusterConfig.accentText }}
                            aria-hidden="true"
                          />
                          <h3
                            className="truncate text-lg font-semibold tracking-tight"
                            style={{ color: clusterConfig.accentText }}
                          >
                            {clusterConfig.displayName}
                          </h3>
                        </div>
                        <p
                          className="text-sm font-medium leading-6"
                          style={{ color: clusterConfig.accentText }}
                        >
                          {clusterConfig.outcome}
                        </p>
                        <p className="text-sm leading-6 text-foreground/70">
                          {clusterConfig.scope}
                        </p>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 shrink-0 text-foreground/40 transition-colors group-hover:text-foreground/70"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-5 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <RingGauge
                        score={result.score}
                        color={clusterConfig.accentColor}
                        delayMs={i * 80}
                      />
                      <div className="min-w-0 space-y-3 text-right">
                        <Badge
                          variant="outline"
                          className={cn(
                            "rounded-md border-foreground/10 bg-muted/50 px-2.5 py-1 text-xs font-medium text-foreground/70",
                            coverage.level === "no_data" &&
                              "text-muted-foreground",
                          )}
                        >
                          {CONFIDENCE_LABELS[coverage.level]}
                        </Badge>
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Entered markers
                          </p>
                          <p className="text-2xl font-semibold tabular-nums text-foreground">
                            {result.markers.length}
                          </p>
                        </div>
                      </div>
                    </div>

                    {trend ? (
                      <div className="flex flex-col gap-2 rounded-lg bg-[var(--surface-sunken)] px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>Previous</span>
                          <span className="tabular-nums">
                            {trend.previousScore ?? "No data"}
                          </span>
                        </div>
                        {delta == null ? (
                          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                            <Minus aria-hidden="true" className="size-3.5" />
                            Trend pending
                          </div>
                        ) : (
                          <div
                            className="flex items-center gap-1.5 text-xs font-semibold tabular-nums"
                            style={{ color: clusterConfig.accentText }}
                          >
                            <span>{formatDelta(delta)}</span>
                            <span className="font-medium text-muted-foreground">
                              since previous
                            </span>
                          </div>
                        )}
                      </div>
                    ) : null}

                    <div
                      className="inline-flex items-center gap-2 text-sm font-medium"
                      style={{ color: clusterConfig.accentText }}
                    >
                      Open deep dive
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-0.5"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
      </div>
    </section>
  );
}
