import markersJson from "@/data/markers.json";
import { getStatus, scoreCluster } from "@/lib/engine/score";
import type {
  Cluster,
  Marker,
  Optimum,
  Status,
  TestWithEntries,
} from "@/lib/types";
import { convertToDefaultUnit } from "@/lib/utils/units";

const markersData = markersJson as { markers: Marker[] };
const markerById = new Map(
  markersData.markers.map((marker) => [marker.id, marker] as const),
);

export type ClusterTrendPoint = {
  testId: string;
  date: string;
  score: number | null;
};

export function clusterScoreSeries(
  tests: TestWithEntries[],
  cluster: Cluster,
): ClusterTrendPoint[] {
  return tests.map(({ test, entries }) => ({
    testId: test.id,
    date: test.test_date,
    score: scoreCluster(entries, cluster).score,
  }));
}

export type MarkerTrendPoint = {
  testId: string;
  date: string;
  value: number;
  status: Status;
};

export type MarkerSeries = {
  points: MarkerTrendPoint[];
  optimum: Optimum;
  defaultUnit: string;
};

export function markerSeries(
  tests: TestWithEntries[],
  markerId: string,
  cluster: Cluster,
): MarkerSeries | null {
  const marker = markerById.get(markerId);
  const clusterEntry = marker?.clusters[cluster];

  if (!marker || !clusterEntry) {
    return null;
  }

  const points = tests.flatMap<MarkerTrendPoint>(({ test, entries }) => {
    const entry = entries.find((e) => e.markerId === markerId);
    if (!entry) return [];

    const value = convertToDefaultUnit(
      marker.id,
      entry.value,
      entry.unit,
      marker.units.default,
    );

    return [
      {
        testId: test.id,
        date: test.test_date,
        value,
        status: getStatus(value, clusterEntry.optimum),
      },
    ];
  });

  return {
    points,
    optimum: clusterEntry.optimum,
    defaultUnit: marker.units.default,
  };
}
