import markersJson from "@/data/markers.json";
import { CLUSTER_CONFIG, CLUSTER_ORDER } from "@/lib/clusters";
import { scoreCluster } from "@/lib/engine/score";
import type { Cluster, Entry, Marker, Status } from "@/lib/types";

// Illustrative values for the landing page story, not a real person's results.
// Every value sits inside the lab reference range in markers.json. Flags and ring
// scores come from the real engine, so the story can never drift from the product.
const STORY_MARKERS: { id: string; first: number; retest: number }[] = [
  { id: "apob", first: 1.05, retest: 0.92 },
  { id: "hba1c", first: 39, retest: 36 },
  { id: "hs-crp", first: 1.8, retest: 1.2 },
  { id: "alt", first: 24, retest: 22 },
  { id: "vitamin-d", first: 55, retest: 68 },
  { id: "tsh", first: 2.4, retest: 2.2 },
  { id: "free-t4", first: 14.1, retest: 14.3 },
  { id: "ferritin", first: 64, retest: 72 },
  { id: "haemoglobin", first: 142, retest: 144 },
  { id: "vitamin-b12", first: 240, retest: 320 },
];

export const STORY_DATES = {
  first: "14 Jul 2026",
  firstMonth: "July",
  retest: "12 Nov 2026",
  retestMonth: "November",
};

export type StoryReading = {
  value: string;
  // "optimal" only when the marker is on target for every goal it feeds.
  status: Exclude<Status, "not_entered">;
};

export type StoryRow = {
  id: string;
  name: string;
  unit: string;
  labRange: string;
  first: StoryReading;
  retest: StoryReading;
  clusters: Cluster[];
};

export type StoryRing = {
  cluster: Cluster;
  name: string;
  first: number;
  retest: number;
};

export type StoryData = {
  rows: StoryRow[];
  rings: StoryRing[];
};

const markerById = new Map(
  (markersJson as { markers: Marker[] }).markers.map((m) => [m.id, m] as const),
);

function getMarker(id: string): Marker {
  const marker = markerById.get(id);
  if (!marker) throw new Error(`Unknown story marker: ${id}`);
  return marker;
}

function formatLabRange(marker: Marker) {
  const range = marker.referenceRange;
  if (!range) return "";
  if (range.min !== null && range.max !== null) return `${range.min}–${range.max}`;
  if (range.max !== null) return `< ${range.max}`;
  if (range.min !== null) return `> ${range.min}`;
  return "";
}

type ClusterScores = Map<Cluster, ReturnType<typeof scoreCluster>>;

function readingFor(id: string, value: number, scores: ClusterScores): StoryReading {
  let status: StoryReading["status"] = "optimal";
  for (const result of scores.values()) {
    const scored = result.markers.find((m) => m.markerId === id);
    // "over" wins when a marker is above one goal's range and below another's.
    if (scored?.status === "over" || (scored?.status === "suboptimal" && status === "optimal")) {
      status = scored.status;
    }
  }
  return { value: String(value), status };
}

function scoreAll(entries: Entry[]): ClusterScores {
  return new Map(CLUSTER_ORDER.map((c) => [c, scoreCluster(entries, c)] as const));
}

export function buildStoryData(): StoryData {
  const markers = STORY_MARKERS.map((m) => ({ ...m, marker: getMarker(m.id) }));
  const firstEntries = markers.map<Entry>((m) => ({ markerId: m.id, value: m.first, unit: m.marker.units.default }));
  const retestEntries = markers.map<Entry>((m) => ({ markerId: m.id, value: m.retest, unit: m.marker.units.default }));
  const firstScores = scoreAll(firstEntries);
  const retestScores = scoreAll(retestEntries);

  const rows = markers.map<StoryRow>(({ id, first, retest, marker }) => ({
    id,
    name: marker.name,
    unit: marker.units.default,
    labRange: formatLabRange(marker),
    first: readingFor(id, first, firstScores),
    retest: readingFor(id, retest, retestScores),
    clusters: CLUSTER_ORDER.filter((c) => marker.clusters[c]),
  }));

  const rings = CLUSTER_ORDER.map<StoryRing>((cluster) => ({
    cluster,
    name: CLUSTER_CONFIG[cluster].displayName,
    first: firstScores.get(cluster)?.score ?? 0,
    retest: retestScores.get(cluster)?.score ?? 0,
  }));

  return { rows, rings };
}

export { STORY_MARKERS };
