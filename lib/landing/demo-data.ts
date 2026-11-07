import type {
  Cluster,
  ConfidenceLevel,
  Optimum,
  Status,
} from "@/lib/types";
import type { MarkerSeries } from "@/lib/engine/trends";

export type LandingRing = {
  cluster: Cluster;
  score: number;
  confidence: ConfidenceLevel;
};

export const LANDING_RINGS: LandingRing[] = [
  { cluster: "longevity", score: 78, confidence: "solid" },
  { cluster: "physical", score: 84, confidence: "solid" },
  { cluster: "mind", score: 71, confidence: "indicative" },
  { cluster: "aesthetics", score: 66, confidence: "indicative" },
];

export type LandingMarker = {
  name: string;
  value: number;
  unit: string;
  optimum: Optimum;
  status: Status;
  cluster: Cluster;
  note: string;
};

export const LANDING_MARKERS: LandingMarker[] = [
  {
    name: "ApoB",
    value: 0.72,
    unit: "g/L",
    optimum: { max: 0.8, aspirational: 0.65 },
    status: "optimal",
    cluster: "longevity",
    note: "Inside the optimal band. Aspirational target 0.65.",
  },
  {
    name: "HbA1c",
    value: 38,
    unit: "mmol/mol",
    optimum: { min: 31, max: 36 },
    status: "over",
    cluster: "longevity",
    note: "Just above the optimal band. Worth tracking quarterly.",
  },
  {
    name: "hs-CRP",
    value: 0.6,
    unit: "mg/L",
    optimum: { max: 1.0 },
    status: "optimal",
    cluster: "longevity",
    note: "Low-grade inflammation reads clean.",
  },
];

export const LANDING_TREND: MarkerSeries = {
  defaultUnit: "g/L",
  optimum: { max: 0.8, aspirational: 0.65 },
  points: [
    { testId: "demo-1", date: "2024-11-10", value: 0.96, status: "over" },
    { testId: "demo-2", date: "2025-03-22", value: 0.88, status: "over" },
    { testId: "demo-3", date: "2025-08-04", value: 0.81, status: "over" },
    { testId: "demo-4", date: "2026-01-18", value: 0.72, status: "optimal" },
  ],
};
