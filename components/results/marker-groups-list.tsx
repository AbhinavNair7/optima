"use client";

import { useMemo, useState } from "react";

import { MarkerCard } from "@/components/results/marker-card";
import { cn } from "@/lib/utils";
import type { MarkerSeries } from "@/lib/engine/trends";
import type { Cluster, Marker, ScoredMarker, Status } from "@/lib/types";

type MarkerGroup = {
  subCategory: string;
  markers: ScoredMarker[];
};

type Filter = "all" | "attention" | "optimal";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "attention", label: "Attention" },
  { value: "optimal", label: "Optimal" },
];

function statusMatchesFilter(status: Status, filter: Filter) {
  if (filter === "all") return true;
  if (filter === "attention") return status === "suboptimal" || status === "over";
  return status === "optimal";
}

type MarkerGroupsListProps = {
  cluster: Cluster;
  groups: MarkerGroup[];
  markerDefinitions: Record<string, Marker | undefined>;
  trendSeriesByMarker: Record<string, MarkerSeries | null>;
  currentTestId: string;
};

function groupSummary(markers: ScoredMarker[]) {
  const counts = {
    attention: 0,
    optimal: 0,
    missing: 0,
  };
  for (const m of markers) {
    if (m.status === "suboptimal" || m.status === "over") counts.attention++;
    else if (m.status === "optimal") counts.optimal++;
    else if (m.status === "not_entered") counts.missing++;
  }
  const parts: string[] = [];
  if (counts.attention > 0)
    parts.push(`${counts.attention} need${counts.attention === 1 ? "s" : ""} attention`);
  if (counts.optimal > 0) parts.push(`${counts.optimal} optimal`);
  if (counts.missing > 0) parts.push(`${counts.missing} not entered`);
  return parts.join(" · ");
}

export function MarkerGroupsList({
  cluster,
  groups,
  markerDefinitions,
  trendSeriesByMarker,
  currentTestId,
}: MarkerGroupsListProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: 0,
      attention: 0,
      optimal: 0,
    };
    for (const g of groups) {
      for (const m of g.markers) {
        c.all++;
        if (m.status === "suboptimal" || m.status === "over") c.attention++;
        else if (m.status === "optimal") c.optimal++;
      }
    }
    return c;
  }, [groups]);

  const visibleCountByGroup = useMemo(
    () =>
      groups.map(
        (g) =>
          g.markers.filter((m) => statusMatchesFilter(m.status, filter)).length,
      ),
    [groups, filter],
  );

  return (
    <div className="space-y-8">
      {/* Filter pills */}
      <div
        role="radiogroup"
        aria-label="Filter markers by status"
        className="flex flex-wrap items-center gap-1.5"
      >
        {FILTERS.map((f) => {
          const isActive = filter === f.value;
          const count = counts[f.value];
          const isDisabled = count === 0 && f.value !== "all";
          return (
            <button
              key={f.value}
              type="button"
              role="radio"
              aria-checked={isActive}
              disabled={isDisabled}
              onClick={() => setFilter(f.value)}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors",
                "disabled:cursor-not-allowed disabled:opacity-50",
                isActive
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-foreground hover:bg-muted/60",
              )}
            >
              {f.label}
              <span
                className={cn(
                  "tabular-nums",
                  isActive ? "text-background/70" : "text-muted-foreground",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subcategory groups */}
      {groups.map((group, gi) => {
        const isGroupHidden = visibleCountByGroup[gi] === 0;
        const summary = groupSummary(group.markers);

        return (
          <section
            key={group.subCategory}
            className={cn("space-y-1", isGroupHidden && "hidden")}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-b border-border pb-2">
              <h2 className="text-base font-semibold tracking-tight text-foreground">
                {group.subCategory}
              </h2>
              <p className="text-xs text-muted-foreground">
                {group.markers.length}{" "}
                {group.markers.length === 1 ? "marker" : "markers"}
                {summary ? <> · {summary}</> : null}
              </p>
            </div>
            <div className="divide-y divide-border/60">
              {group.markers.map((marker) => (
                <MarkerCard
                  key={marker.markerId}
                  cluster={cluster}
                  marker={marker}
                  markerDefinition={markerDefinitions[marker.markerId]}
                  trendSeries={trendSeriesByMarker[marker.markerId]}
                  currentTestId={currentTestId}
                  hidden={!statusMatchesFilter(marker.status, filter)}
                />
              ))}
            </div>
          </section>
        );
      })}

      {/* No results state */}
      {counts.all > 0 &&
        visibleCountByGroup.every((c) => c === 0) && (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
            No markers match this filter.
          </div>
        )}
    </div>
  );
}
