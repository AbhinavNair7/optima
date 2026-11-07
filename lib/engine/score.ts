import markersJson from "@/data/markers.json";
import type {
  Cluster,
  ClusterCoverage,
  ClusterScore,
  Entry,
  Marker,
  Optimum,
  ScoredMarker,
  Status,
} from "@/lib/types";
import { convertToDefaultUnit } from "@/lib/utils/units";

const markersData = markersJson as { markers: Marker[] };

const TIER_WEIGHTS: Record<1 | 2 | 3, number> = {
  1: 4,
  2: 2,
  3: 1,
};

const markerById = new Map(
  markersData.markers.map((marker) => [marker.id, marker] as const),
);

function clampScore(score: number) {
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function getStatus(value: number, optimum: Optimum): Status {
  if (optimum.min !== undefined && value < optimum.min) {
    return "suboptimal";
  }

  if (optimum.max !== undefined && value > optimum.max) {
    return "over";
  }

  return "optimal";
}

export function scoreAgainstOptimum(value: number, optimum: Optimum) {
  if (optimum.min !== undefined && optimum.max !== undefined) {
    const rangeWidth = optimum.max - optimum.min;

    if (rangeWidth <= 0) {
      return value === optimum.min ? 100 : 0;
    }

    if (value >= optimum.min && value <= optimum.max) {
      return 100;
    }

    if (value > optimum.max) {
      return clampScore(100 * (1 - (value - optimum.max) / rangeWidth));
    }

    return clampScore(100 * (1 - (optimum.min - value) / rangeWidth));
  }

  if (optimum.max !== undefined) {
    if (value <= optimum.max) {
      return 100;
    }

    return clampScore(100 * (1 - (value - optimum.max) / optimum.max));
  }

  if (optimum.min !== undefined) {
    if (value >= optimum.min) {
      return 100;
    }

    return clampScore(100 * (value / optimum.min));
  }

  return 100;
}

export function confidenceLevelForCoverage(
  enteredClusterMarkers: number,
  coverage: number,
): ClusterCoverage["level"] {
  if (enteredClusterMarkers === 0) {
    return "no_data";
  }

  if (coverage < 1 / 3) {
    return "provisional";
  }

  if (coverage <= 2 / 3) {
    return "indicative";
  }

  return "solid";
}

export function scoreMarker(markerId: string, value: number, unit: string) {
  const marker = markerById.get(markerId);

  if (!marker) {
    throw new Error(`Unknown marker: ${markerId}`);
  }

  const convertedValue = convertToDefaultUnit(
    marker.id,
    value,
    unit,
    marker.units.default,
  );

  return Object.fromEntries(
    Object.entries(marker.clusters).map(([cluster, clusterEntry]) => [
      cluster,
      {
        status: getStatus(convertedValue, clusterEntry.optimum),
        score: scoreAgainstOptimum(convertedValue, clusterEntry.optimum),
        optimum: clusterEntry.optimum,
        tier: clusterEntry.tier,
      },
    ]),
  ) as Record<
    Cluster,
    {
      status: Status;
      score: number;
      optimum: Optimum;
      tier: 1 | 2 | 3;
    }
  >;
}

export function coverageForCluster(
  markerIds: string[],
  cluster: Cluster,
): ClusterCoverage {
  const enteredMarkerIds = new Set(markerIds);
  const enteredClusterMarkerIds = markersData.markers
    .filter((marker) => marker.clusters[cluster])
    .map((marker) => marker.id)
    .filter((markerId) => enteredMarkerIds.has(markerId));
  const tier1MarkerIds = markersData.markers
    .filter((marker) => marker.clusters[cluster]?.tier === 1)
    .map((marker) => marker.id);
  const enteredTier1 = tier1MarkerIds.filter((markerId) =>
    enteredMarkerIds.has(markerId),
  ).length;

  const coverage =
    tier1MarkerIds.length === 0 ? 0 : enteredTier1 / tier1MarkerIds.length;

  return {
    level: confidenceLevelForCoverage(enteredClusterMarkerIds.length, coverage),
    coverage,
    enteredTier1,
    totalTier1: tier1MarkerIds.length,
  };
}

export function scoreCluster(
  entries: Entry[],
  cluster: Cluster,
): ClusterScore {
  const scoredMarkers = entries.flatMap<ScoredMarker>((entry) => {
    const marker = markerById.get(entry.markerId);
    const clusterEntry = marker?.clusters[cluster];

    if (!marker || !clusterEntry) {
      return [];
    }

    const convertedValue = convertToDefaultUnit(
      marker.id,
      entry.value,
      entry.unit,
      marker.units.default,
    );

    return [
      {
        markerId: marker.id,
        name: marker.name,
        value: entry.value,
        unit: entry.unit,
        convertedValue,
        defaultUnit: marker.units.default,
        status: getStatus(convertedValue, clusterEntry.optimum),
        score: scoreAgainstOptimum(convertedValue, clusterEntry.optimum),
        optimum: clusterEntry.optimum,
        tier: clusterEntry.tier,
      },
    ];
  });

  const enteredTier1MarkerIds = new Set(
    scoredMarkers
      .filter((marker) => marker.tier === 1)
      .map((marker) => marker.markerId),
  );
  const missingTier1 = markersData.markers
    .filter((marker) => marker.clusters[cluster]?.tier === 1)
    .map((marker) => marker.id)
    .filter((markerId) => !enteredTier1MarkerIds.has(markerId));
  const score =
    scoredMarkers.length === 0
      ? null
      : clampScore(
          scoredMarkers.reduce(
            (total, marker) =>
              total + marker.score * TIER_WEIGHTS[marker.tier],
            0,
          ) /
            scoredMarkers.reduce(
              (total, marker) => total + TIER_WEIGHTS[marker.tier],
              0,
            ),
        );

  return {
    score,
    markers: scoredMarkers,
    missingTier1,
  };
}
