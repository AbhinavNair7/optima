export type Cluster = "longevity" | "physical" | "mind" | "aesthetics";

export type Status = "optimal" | "suboptimal" | "over" | "not_entered";

export type ConfidenceLevel =
  | "provisional"
  | "indicative"
  | "solid"
  | "no_data";

export type Optimum = {
  min?: number;
  max?: number;
  aspirational?: number;
  note?: string;
};

export type ReferenceRange = {
  min: number | null;
  max: number | null;
  unit: string;
};

export type Citation = {
  title: string;
  url: string;
};

export type ClusterEntry = {
  tier: 1 | 2 | 3;
  optimum: Optimum;
  citation: Citation;
  subCategory?: string;
  rationale?: string;
  studySummary?: string;
};

export type Marker = {
  id: string;
  name: string;
  fullName: string;
  category: string;
  description: string;
  plausibilityMax: number;
  units: {
    default: string;
    alternates: string[];
  };
  clusterTags: string[];
  clusters: Partial<Record<Cluster, ClusterEntry>>;
  panels: string[];
  referenceRange?: ReferenceRange;
};

export type Entry = {
  markerId: string;
  value: number;
  unit: string;
};

export type ScoredMarker = {
  markerId: string;
  name: string;
  value: number;
  unit: string;
  convertedValue: number;
  defaultUnit: string;
  status: Status;
  score: number;
  optimum: Optimum;
  tier: 1 | 2 | 3;
};

export type ClusterScore = {
  score: number | null;
  markers: ScoredMarker[];
  missingTier1: string[];
};

export type ClusterCoverage = {
  level: ConfidenceLevel;
  coverage: number;
  enteredTier1: number;
  totalTier1: number;
};

export type TestRow = {
  id: string;
  test_date: string;
  created_at: string;
};

export type TestWithEntries = {
  test: TestRow;
  entries: Entry[];
};
