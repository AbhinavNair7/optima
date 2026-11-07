import markersJson from "@/data/markers.json";
import { ClusterRingsCard } from "@/components/results/cluster-rings-card";
import { RangeBar } from "@/components/results/range-bar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CLUSTER_CONFIG, CLUSTER_ORDER } from "@/lib/clusters";
import { coverageForCluster, scoreCluster } from "@/lib/engine/score";
import type {
  Cluster,
  Entry,
  Marker,
  Optimum,
  ReferenceRange,
  Status,
} from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_LABELS: Record<Status, string> = {
  optimal: "Optimal",
  suboptimal: "Low",
  over: "High",
  not_entered: "Missing",
};

const STATUS_CLASSES: Record<Status, string> = {
  optimal: "text-[#2D8659]",
  suboptimal: "text-[#C77E32]",
  over: "text-[#B33A3A]",
  not_entered: "text-muted-foreground",
};

const markersData = markersJson as { markers: Marker[] };
const markerById = new Map(
  markersData.markers.map((marker) => [marker.id, marker] as const),
);

const playgroundEntries: Entry[] = [
  { markerId: "ferritin", value: 12, unit: "ng/mL" },
  { markerId: "tsat", value: 32, unit: "%" },
  { markerId: "total-testosterone-men", value: 35, unit: "nmol/L" },
  { markerId: "igf-1", value: 180, unit: "ng/mL" },
  { markerId: "omega-3-index", value: 9, unit: "%" },
];

const stateSamples = [
  {
    label: "Very low",
    markerId: "ferritin",
    cluster: "physical",
    value: 12,
  },
  {
    label: "Optimal",
    markerId: "tsat",
    cluster: "physical",
    value: 32,
  },
  {
    label: "Very high",
    markerId: "total-testosterone-men",
    cluster: "longevity",
    value: 35,
  },
  {
    label: "Missing value",
    markerId: "active-b12",
    cluster: "mind",
    value: null,
  },
] satisfies {
  label: string;
  markerId: string;
  cluster: Cluster;
  value: number | null;
}[];

const clusterSpecificMarkerIds = [
  "ferritin",
  "tsat",
  "total-testosterone-men",
  "igf-1",
  "omega-3-index",
  "active-b12",
];

function getMarker(markerId: string) {
  const marker = markerById.get(markerId);

  if (!marker) {
    throw new Error(`Unknown marker: ${markerId}`);
  }

  return marker;
}

function formatNumber(value: number) {
  if (Number.isInteger(value)) {
    return value.toString();
  }

  return value.toFixed(2).replace(/\.?0+$/, "");
}

function formatOptimum(optimum: Optimum, unit: string) {
  if (optimum.min !== undefined && optimum.max !== undefined) {
    return `${formatNumber(optimum.min)}-${formatNumber(optimum.max)} ${unit}`;
  }

  if (optimum.max !== undefined) {
    return `<= ${formatNumber(optimum.max)} ${unit}`;
  }

  if (optimum.min !== undefined) {
    return `>= ${formatNumber(optimum.min)} ${unit}`;
  }

  return unit;
}

function statusForValue(value: number | null, optimum: Optimum): Status {
  if (value === null) {
    return "not_entered";
  }

  if (optimum.min !== undefined && value < optimum.min) {
    return "suboptimal";
  }

  if (optimum.max !== undefined && value > optimum.max) {
    return "over";
  }

  return "optimal";
}

function referenceRangeForMarker(marker: Marker): ReferenceRange | undefined {
  return marker.referenceRange;
}

export const metadata = {
  robots: { index: false, follow: false },
};

export default function DevPlaygroundPage() {
  const markerIds = playgroundEntries.map((entry) => entry.markerId);
  const clusterResults = CLUSTER_ORDER.map((cluster) => ({
    cluster,
    result: scoreCluster(playgroundEntries, cluster),
    coverage: coverageForCluster(markerIds, cluster),
  }));

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4">
          <p className="text-sm font-semibold">Laive Health</p>
          <Badge variant="outline">Dev playground</Badge>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 md:py-12">
        <section className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-normal">
            Dev playground
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            Static marker fixtures.
          </p>
        </section>

        <ClusterRingsCard testId="dev-playground" results={clusterResults} />

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-normal">
            Range states
          </h2>
          <div className="grid gap-3">
            {stateSamples.map((sample) => {
              const marker = getMarker(sample.markerId);
              const clusterEntry = marker.clusters[sample.cluster];

              if (!clusterEntry) {
                return null;
              }

              const status = statusForValue(sample.value, clusterEntry.optimum);

              return (
                <Card key={`${sample.markerId}-${sample.cluster}`}>
                  <CardContent className="space-y-4 p-4">
                    <div className="grid gap-3 md:grid-cols-[1fr_1fr] md:items-start">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-medium">{marker.name}</p>
                          <Badge variant="outline">{sample.label}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {CLUSTER_CONFIG[sample.cluster].displayName}
                        </p>
                      </div>
                      <div className="grid gap-2 text-sm sm:grid-cols-3">
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Value
                          </p>
                          <p className="font-mono">
                            {sample.value === null
                              ? "Missing"
                              : `${formatNumber(sample.value)} ${
                                  marker.units.default
                                }`}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Optimum
                          </p>
                          <p className="font-mono">
                            {formatOptimum(
                              clusterEntry.optimum,
                              marker.units.default,
                            )}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Status
                          </p>
                          <p
                            className={cn(
                              "text-sm font-medium",
                              STATUS_CLASSES[status],
                            )}
                          >
                            {STATUS_LABELS[status]}
                          </p>
                        </div>
                      </div>
                    </div>
                    <RangeBar
                      value={sample.value}
                      unit={marker.units.default}
                      optimum={clusterEntry.optimum}
                      status={status}
                      referenceRange={referenceRangeForMarker(marker)}
                    />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-normal">
            Cluster-specific optima
          </h2>
          <div className="grid gap-3">
            {clusterSpecificMarkerIds.map((markerId) => {
              const marker = getMarker(markerId);

              return (
                <Card key={marker.id}>
                  <CardHeader>
                    <CardTitle className="tracking-normal">
                      {marker.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-3 sm:grid-cols-2">
                    {CLUSTER_ORDER.map((cluster) => {
                      const clusterEntry = marker.clusters[cluster];

                      if (!clusterEntry) {
                        return null;
                      }

                      return (
                        <div
                          key={`${marker.id}-${cluster}`}
                          className="rounded-lg border p-3"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-medium">
                              {CLUSTER_CONFIG[cluster].displayName}
                            </p>
                            <Badge
                              variant="outline"
                              className="font-mono text-[11px]"
                            >
                              T{clusterEntry.tier}
                            </Badge>
                          </div>
                          <p className="mt-2 font-mono text-sm">
                            {formatOptimum(
                              clusterEntry.optimum,
                              marker.units.default,
                            )}
                          </p>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
