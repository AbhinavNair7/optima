"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";

import { MarkerSparkline } from "@/components/results/marker-sparkline";
import { MarkerTrendChart } from "@/components/results/marker-trend-chart";
import { RangeBar } from "@/components/results/range-bar";
import { CLUSTER_CONFIG } from "@/lib/clusters";
import type { MarkerSeries } from "@/lib/engine/trends";
import { cn } from "@/lib/utils";
import type { Cluster, Marker, ScoredMarker, Status } from "@/lib/types";

const STATUS_CONFIG: Record<
  Status,
  { label: string; bgClass: string; textClass: string; dotClass: string }
> = {
  optimal: {
    label: "Optimal",
    bgClass: "bg-[var(--status-optimal-bg)]",
    textClass: "text-[var(--status-optimal-text)]",
    dotClass: "bg-[var(--status-optimal)]",
  },
  suboptimal: {
    label: "Suboptimal",
    bgClass: "bg-[var(--status-suboptimal-bg)]",
    textClass: "text-[var(--status-suboptimal-text)]",
    dotClass: "bg-[var(--status-suboptimal)]",
  },
  over: {
    label: "Above optimal",
    bgClass: "bg-[var(--status-over-bg)]",
    textClass: "text-[var(--status-over-text)]",
    dotClass: "bg-[var(--status-over)]",
  },
  not_entered: {
    label: "Not entered",
    bgClass: "bg-muted",
    textClass: "text-muted-foreground",
    dotClass: "bg-muted-foreground/40",
  },
};

const TIER_DOT_CLASS: Record<1 | 2 | 3, string> = {
  1: "bg-[var(--tier-1-text)]",
  2: "bg-[var(--tier-2-text)]",
  3: "bg-[var(--tier-3-text)]/70",
};

const TIER_LABEL: Record<1 | 2 | 3, string> = {
  1: "Tier 1 — strong evidence",
  2: "Tier 2 — moderate evidence",
  3: "Tier 3 — supportive evidence",
};

type MarkerCardProps = {
  cluster: Cluster;
  marker: ScoredMarker;
  markerDefinition?: Marker;
  trendSeries?: MarkerSeries | null;
  currentTestId?: string;
  hidden?: boolean;
};

function formatNumber(value: number) {
  if (Number.isInteger(value)) return value.toString();
  return value.toFixed(2).replace(/\.?0+$/, "");
}

export function MarkerCard({
  cluster,
  marker,
  markerDefinition,
  trendSeries,
  currentTestId,
  hidden = false,
}: MarkerCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const statusConfig = STATUS_CONFIG[marker.status];
  const clusterConfig = CLUSTER_CONFIG[cluster];
  const clusterEntry = markerDefinition?.clusters[cluster];
  const referenceRange = markerDefinition?.referenceRange;
  const hasTrend = Boolean(trendSeries && trendSeries.points.length >= 2);
  const isUnentered = marker.status === "not_entered";

  const optimalRangeText = (() => {
    const { min, max } = marker.optimum;
    if (min !== undefined && max !== undefined)
      return `${formatNumber(min)} – ${formatNumber(max)}`;
    if (max !== undefined) return `up to ${formatNumber(max)}`;
    if (min !== undefined) return `at least ${formatNumber(min)}`;
    return null;
  })();

  const hasClusterVariantOptima = (() => {
    if (!markerDefinition) return false;
    const optima = Object.values(markerDefinition.clusters)
      .map((entry) => entry?.optimum)
      .filter((opt): opt is NonNullable<typeof opt> => Boolean(opt));
    if (optima.length < 2) return false;
    const signature = (opt: (typeof optima)[number]) =>
      `${opt.min ?? ""}|${opt.max ?? ""}|${opt.aspirational ?? ""}`;
    const first = signature(optima[0]);
    return optima.some((opt) => signature(opt) !== first);
  })();

  return (
    <div
      data-marker
      data-status={marker.status}
      className={cn("group", hidden && "hidden")}
    >
      <button
        type="button"
        onClick={() => setIsExpanded((v) => !v)}
        aria-expanded={isExpanded}
        aria-controls={`${marker.markerId}-detail`}
        className={cn(
          "grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-3 text-left transition-colors hover:bg-muted/40 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)_auto_minmax(7rem,1fr)_auto_auto] md:gap-x-5 md:py-3.5",
        )}
      >
        {/* Name + tier */}
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            title={TIER_LABEL[marker.tier]}
            className={cn("size-1.5 shrink-0 rounded-full", TIER_DOT_CLASS[marker.tier])}
          />
          <span className="truncate text-sm font-medium text-foreground">
            {marker.name}
          </span>
        </div>

        {/* Value — mobile uses the second column on row 1 (right); desktop on the same row */}
        <div className="flex items-baseline justify-end gap-1 md:justify-start">
          {isUnentered ? (
            <span className="text-sm text-muted-foreground">Not entered</span>
          ) : (
            <>
              <span className="text-sm font-semibold tabular-nums text-foreground">
                {formatNumber(marker.value)}
              </span>
              <span className="text-xs text-muted-foreground">{marker.unit}</span>
            </>
          )}
        </div>

        {/* Status pill — desktop only */}
        <span
          className={cn(
            "hidden items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium md:inline-flex",
            statusConfig.bgClass,
            statusConfig.textClass,
          )}
        >
          <span
            aria-hidden="true"
            className={cn("size-1.5 rounded-full", statusConfig.dotClass)}
          />
          {statusConfig.label}
        </span>

        {/* Compact range bar — desktop only */}
        <div className="hidden md:block">
          <RangeBar
            value={marker.convertedValue}
            optimum={marker.optimum}
            referenceRange={referenceRange}
            status={marker.status}
            unit={marker.defaultUnit}
            variant="compact"
          />
        </div>

        {/* Sparkline slot — keeps row alignment even when no trend */}
        <div
          aria-hidden="true"
          className="hidden h-4 w-14 items-center text-foreground md:flex"
        >
          {hasTrend && trendSeries ? (
            <MarkerSparkline series={trendSeries} />
          ) : null}
        </div>

        {/* Chevron */}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-200 col-start-2 row-start-1 self-center md:col-auto md:row-auto",
            isExpanded && "rotate-180",
          )}
        />

        {/* Mobile status pill — row 2 spans full width */}
        <div className="col-span-2 -mt-1 flex items-center justify-between gap-2 md:hidden">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
              statusConfig.bgClass,
              statusConfig.textClass,
            )}
          >
            <span
              aria-hidden="true"
              className={cn("size-1.5 rounded-full", statusConfig.dotClass)}
            />
            {statusConfig.label}
          </span>
          <div className="min-w-0 max-w-[40%] flex-1">
            <RangeBar
              value={marker.convertedValue}
              optimum={marker.optimum}
              referenceRange={referenceRange}
              status={marker.status}
              unit={marker.defaultUnit}
              variant="compact"
            />
          </div>
        </div>
      </button>

      {isExpanded && (
        <div
          id={`${marker.markerId}-detail`}
          className="space-y-5 border-t border-border/60 bg-[var(--surface-sunken)]/40 px-4 py-5 animate-in fade-in-0 slide-in-from-top-1 duration-200 md:px-5"
        >
          {/* Cluster-variant note — only for the 6 markers whose optimum differs across clusters */}
          {hasClusterVariantOptima && (
            <p className="text-xs leading-5 text-muted-foreground">
              Optimal range here is set for{" "}
              <span
                className="font-medium"
                style={{ color: clusterConfig.accentText }}
              >
                {clusterConfig.displayName}
              </span>
              . Other clusters use different targets for this marker.
            </p>
          )}

          {/* Full range bar with labels */}
          <div>
            <RangeBar
              value={marker.convertedValue}
              optimum={marker.optimum}
              referenceRange={referenceRange}
              status={marker.status}
              unit={marker.defaultUnit}
              variant="full"
            />
          </div>

          {/* Rationale + evidence */}
          {(clusterEntry?.rationale || clusterEntry?.studySummary) && (
            <div className="space-y-3">
              {clusterEntry.rationale && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Why it matters for{" "}
                    <span style={{ color: clusterConfig.accentText }}>
                      {clusterConfig.displayName}
                    </span>
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-foreground/80">
                    {clusterEntry.rationale}
                  </p>
                </div>
              )}
              {clusterEntry.studySummary && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Evidence
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-foreground/80">
                    {clusterEntry.studySummary}
                  </p>
                  {clusterEntry.citation && (
                    <a
                      href={clusterEntry.citation.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={clusterEntry.citation.title}
                      aria-label={`View source, ${clusterEntry.citation.title}`}
                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
                    >
                      View source
                      <ExternalLink aria-hidden="true" className="size-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Description (about the marker) */}
          {markerDefinition?.description && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                About this marker
              </h4>
              <p className="mt-1 text-sm leading-6 text-foreground/80">
                {markerDefinition.description}
              </p>
            </div>
          )}

          {/* Trend chart */}
          {hasTrend && trendSeries && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Trend across {trendSeries.points.length} tests
                </h4>
                {optimalRangeText && (
                  <p className="text-xs tabular-nums text-muted-foreground">
                    Optimal for {clusterConfig.displayName}: {optimalRangeText}{" "}
                    {marker.defaultUnit}
                  </p>
                )}
              </div>
              <div className="mt-2">
                <MarkerTrendChart
                  series={trendSeries}
                  unit={marker.defaultUnit}
                  highlightTestId={currentTestId}
                />
              </div>
            </div>
          )}

          {/* Reference values — only fields not shown elsewhere on the screen */}
          {(referenceRange ||
            marker.unit !== marker.defaultUnit ||
            marker.tier) && (
            <dl className="divide-y divide-border/60 border-t border-border/60 text-sm">
              {referenceRange && (
                <div className="flex items-baseline justify-between gap-4 py-2">
                  <dt className="text-muted-foreground">Lab reference</dt>
                  <dd className="text-right font-medium tabular-nums text-foreground">
                    {referenceRange.min ?? "—"} – {referenceRange.max ?? "—"}{" "}
                    {referenceRange.unit}
                  </dd>
                </div>
              )}
              {marker.unit !== marker.defaultUnit && (
                <div className="flex items-baseline justify-between gap-4 py-2">
                  <dt className="text-muted-foreground">Converted value</dt>
                  <dd className="text-right font-medium tabular-nums text-foreground">
                    {formatNumber(marker.convertedValue)} {marker.defaultUnit}
                  </dd>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-4 py-2">
                <dt className="text-muted-foreground">Evidence tier</dt>
                <dd className="text-right font-medium text-foreground">
                  {TIER_LABEL[marker.tier]}
                </dd>
              </div>
            </dl>
          )}
        </div>
      )}
    </div>
  );
}
