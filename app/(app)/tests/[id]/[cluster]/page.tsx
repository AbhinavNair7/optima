import Link from "next/link";
import { notFound } from "next/navigation";

import markersJson from "@/data/markers.json";
import { PageEvent } from "@/components/analytics/page-event";
import { AppBreadcrumb } from "@/components/app-breadcrumb";
import { MarkerGroupsList } from "@/components/results/marker-groups-list";
import {
  NextSteps,
  type PriorityRecommendation,
  type SecondaryRecommendation,
} from "@/components/results/next-steps";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  CLUSTER_CONFIG,
  CLUSTER_ORDER,
  CONFIDENCE_CONFIG,
  NON_BLOOD_PREDICTORS,
} from "@/lib/clusters";
import { DISCLAIMER_EVIDENCE_FLAGS } from "@/lib/disclaimers";
import { coverageForCluster, scoreCluster } from "@/lib/engine/score";
import { markerSeries } from "@/lib/engine/trends";
import { getAllTestsWithEntries } from "@/lib/results/all-tests-data";
import { getTestWithEntries } from "@/lib/results/test-data";
import type { Cluster, Marker, ScoredMarker } from "@/lib/types";

const MAX_PRIORITY_RECOMMENDATIONS = 3;

const markersData = markersJson as { markers: Marker[] };
const markerById = new Map(
  markersData.markers.map((marker) => [marker.id, marker] as const)
);

type ClusterPageProps = {
  params: Promise<{
    id: string;
    cluster: string;
  }>;
};

function isCluster(value: string): value is Cluster {
  return CLUSTER_ORDER.includes(value as Cluster);
}

function markerSortRank(marker: ScoredMarker) {
  if (marker.status === "suboptimal" || marker.status === "over") return 0;
  if (marker.status === "optimal") return 1;
  return 2;
}

function sortMarkersForDrilldown(markers: ScoredMarker[]) {
  return [...markers].sort((first, second) => {
    const statusRank = markerSortRank(first) - markerSortRank(second);
    if (statusRank !== 0) return statusRank;
    if (first.tier !== second.tier) return first.tier - second.tier;
    return first.name.localeCompare(second.name);
  });
}

function subCategoryForMarker(marker: ScoredMarker, cluster: Cluster) {
  return (
    markerById.get(marker.markerId)?.clusters[cluster]?.subCategory ?? "Other"
  );
}

function groupMarkersForDrilldown(markers: ScoredMarker[], cluster: Cluster) {
  const groups = new Map<string, ScoredMarker[]>();

  for (const marker of markers) {
    const subCategory = subCategoryForMarker(marker, cluster);
    groups.set(subCategory, [...(groups.get(subCategory) ?? []), marker]);
  }

  return [...groups.entries()]
    .sort(([first], [second]) => {
      if (first === "Other") return 1;
      if (second === "Other") return -1;
      return first.localeCompare(second);
    })
    .map(([subCategory, groupMarkers]) => ({
      subCategory,
      markers: sortMarkersForDrilldown(groupMarkers),
    }));
}

function sortRecommendedItems<T extends { tier: 1 | 2 | 3; name: string }>(
  items: T[]
) {
  return [...items].sort((first, second) => {
    if (first.tier !== second.tier) return first.tier - second.tier;
    return first.name.localeCompare(second.name);
  });
}

export default async function ClusterPage({ params }: ClusterPageProps) {
  const { id, cluster: clusterParam } = await params;

  if (!isCluster(clusterParam)) {
    notFound();
  }

  const { entries } = await getTestWithEntries(id);
  const { tests: allTests } = await getAllTestsWithEntries();
  const result = scoreCluster(entries, clusterParam);
  const coverage = coverageForCluster(
    entries.map((entry) => entry.markerId),
    clusterParam
  );
  const markerGroups = groupMarkersForDrilldown(result.markers, clusterParam);

  // Recommendations: split into top-3 priority (with rationale) and the rest.
  const missingMarkers = result.missingTier1
    .map((markerId) => markerById.get(markerId))
    .filter((marker): marker is Marker => Boolean(marker));
  const allBloodRecs = sortRecommendedItems(
    missingMarkers.map((marker) => ({
      id: marker.id,
      name: marker.name,
      tier: marker.clusters[clusterParam]?.tier ?? 1,
      rationale: marker.clusters[clusterParam]?.rationale ?? "",
    }))
  );
  const priorityRecs: PriorityRecommendation[] = allBloodRecs
    .slice(0, MAX_PRIORITY_RECOMMENDATIONS)
    .map((item) => ({
      id: item.id,
      name: item.name,
      tier: item.tier,
      rationale: item.rationale,
    }));
  const otherBloodRecs: SecondaryRecommendation[] = allBloodRecs
    .slice(MAX_PRIORITY_RECOMMENDATIONS)
    .map(({ id: itemId, name, tier }) => ({ id: itemId, name, tier }));
  const nonBloodRecs: SecondaryRecommendation[] = sortRecommendedItems(
    NON_BLOOD_PREDICTORS[clusterParam].flatMap((item) => item.predictors)
  ).map((p, i) => ({ id: `nb-${i}-${p.name}`, name: p.name, tier: p.tier }));

  const clusterConfig = CLUSTER_CONFIG[clusterParam];
  const confidenceConfig = CONFIDENCE_CONFIG[coverage.level];

  // Status summary line for the header
  const enteredCount = result.markers.length;
  const attentionCount = result.markers.filter(
    (m) => m.status === "suboptimal" || m.status === "over"
  ).length;
  const optimalCount = result.markers.filter(
    (m) => m.status === "optimal"
  ).length;
  const missingT1Count = result.missingTier1.length;

  const summaryParts: string[] = [];
  if (enteredCount > 0)
    summaryParts.push(
      `${enteredCount} marker${enteredCount === 1 ? "" : "s"} entered`
    );
  if (attentionCount > 0) summaryParts.push(`${attentionCount} need attention`);
  if (optimalCount > 0) summaryParts.push(`${optimalCount} optimal`);
  if (missingT1Count > 0)
    summaryParts.push(`${missingT1Count} Tier 1 missing`);
  const summaryLine = summaryParts.join(" · ");

  const markerDefinitions: Record<string, Marker | undefined> = {};
  const trendSeriesByMarker: Record<string, ReturnType<typeof markerSeries>> = {};
  for (const m of result.markers) {
    markerDefinitions[m.markerId] = markerById.get(m.markerId);
    trendSeriesByMarker[m.markerId] = markerSeries(
      allTests,
      m.markerId,
      clusterParam,
    );
  }

  return (
    <main
      data-ph-mask
      className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 pb-16 pt-6 md:pt-10"
    >
      <PageEvent event="cluster_drilldown_opened" />
      <AppBreadcrumb
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Results", href: `/tests/${id}` },
          { label: clusterConfig.displayName },
        ]}
      />

      {/* Cluster header */}
      <header
        className="rounded-2xl border p-5 md:p-6"
        style={{
          backgroundColor: clusterConfig.accentBg,
          borderColor: `color-mix(in srgb, ${clusterConfig.accentColor} 20%, transparent)`,
        }}
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1.5">
            <h1
              className="text-2xl font-semibold tracking-tight md:text-3xl"
              style={{ color: clusterConfig.accentText }}
            >
              {clusterConfig.displayName}
            </h1>
            <p
              className="max-w-md text-sm font-medium leading-relaxed"
              style={{ color: clusterConfig.accentText }}
            >
              {clusterConfig.outcome}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-foreground/70">
              {clusterConfig.scope}
            </p>
          </div>

          {/* Score display */}
          <div className="flex flex-col items-start gap-2 md:items-end">
            {result.score === null ? (
              <span className="text-2xl font-semibold text-muted-foreground">
                —
              </span>
            ) : (
              <div className="flex items-baseline gap-1">
                <span
                  className="text-5xl font-semibold tabular-nums tracking-tight md:text-6xl"
                  style={{ color: clusterConfig.accentText }}
                >
                  {result.score}
                </span>
                <span className="text-base font-medium text-muted-foreground">
                  /100
                </span>
              </div>
            )}
            <Popover>
              <PopoverTrigger
                render={
                  <button
                    type="button"
                    aria-label={`Explain ${confidenceConfig.label} confidence`}
                    className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2"
                  />
                }
              >
                <Badge
                  variant="outline"
                  className="cursor-help rounded-md border-foreground/10 bg-white/60 px-2.5 py-0.5 text-xs font-medium text-foreground/70 underline decoration-dotted decoration-foreground/30 underline-offset-2"
                >
                  {confidenceConfig.label}
                </Badge>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                className="max-w-xs text-sm leading-6 text-muted-foreground"
              >
                <p>
                  <span className="font-medium text-foreground">
                    {confidenceConfig.label}.
                  </span>{" "}
                  {confidenceConfig.description}. Confidence rises as you enter
                  more of the essential markers for this cluster.
                </p>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Status summary line */}
        {summaryLine && (
          <p className="mt-4 border-t border-foreground/10 pt-4 text-sm text-foreground/75">
            {summaryLine}
          </p>
        )}
      </header>

      {/* Marker groups */}
      <section>
        {result.markers.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No markers entered for this cluster yet.
            </p>
          </div>
        ) : (
          <MarkerGroupsList
            cluster={clusterParam}
            groups={markerGroups}
            markerDefinitions={markerDefinitions}
            trendSeriesByMarker={trendSeriesByMarker}
            currentTestId={id}
          />
        )}
      </section>

      {/* Next steps */}
      <NextSteps
        clusterDisplayName={clusterConfig.displayName}
        priority={priorityRecs}
        otherBlood={otherBloodRecs}
        nonBlood={nonBloodRecs}
      />

      {/* Evidence note — demoted from banner to inline footnote */}
      <p className="text-xs leading-6 text-muted-foreground">
        {DISCLAIMER_EVIDENCE_FLAGS}{" "}
        <Link
          href="/methodology"
          className="font-medium text-foreground underline-offset-2 hover:underline"
        >
          How scoring and evidence tiers work
        </Link>
      </p>
    </main>
  );
}
