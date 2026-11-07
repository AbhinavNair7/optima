import type { Cluster, ClusterCoverage } from "@/lib/types";

export const CLUSTER_ORDER: Cluster[] = [
  "longevity",
  "physical",
  "mind",
  "aesthetics",
];

export const CLUSTER_CONFIG: Record<
  Cluster,
  {
    displayName: string;
    outcome: string;
    scope: string;
    accentColor: string;
    accentBg: string;
    accentText: string;
    pillClassName: string;
  }
> = {
  longevity: {
    displayName: "Live Longer",
    outcome: "Lifespan and healthspan.",
    scope:
      "Cardiovascular, metabolic, and inflammatory markers that drive long-term risk.",
    accentColor: "var(--cluster-longevity)",
    accentBg: "var(--cluster-longevity-bg)",
    accentText: "var(--cluster-longevity-text)",
    pillClassName: "bg-[var(--cluster-longevity-bg)] text-[var(--cluster-longevity-text)]",
  },
  physical: {
    displayName: "Move Freely",
    outcome: "Movement, recovery, and physical capacity.",
    scope:
      "Iron, thyroid, hormones, and nutrients that govern how the body performs.",
    accentColor: "var(--cluster-physical)",
    accentBg: "var(--cluster-physical-bg)",
    accentText: "var(--cluster-physical-text)",
    pillClassName: "bg-[var(--cluster-physical-bg)] text-[var(--cluster-physical-text)]",
  },
  mind: {
    displayName: "Think Sharper",
    outcome: "Cognition, mood, and brain health.",
    scope:
      "B-vitamins, thyroid, glucose, and inflammation markers behind mental performance.",
    accentColor: "var(--cluster-mind)",
    accentBg: "var(--cluster-mind-bg)",
    accentText: "var(--cluster-mind-text)",
    pillClassName: "bg-[var(--cluster-mind-bg)] text-[var(--cluster-mind-text)]",
  },
  aesthetics: {
    displayName: "Look Better",
    outcome: "Skin condition and body composition.",
    scope:
      "Iron, thyroid, sex hormones, and lipids that show on the outside.",
    accentColor: "var(--cluster-aesthetics)",
    accentBg: "var(--cluster-aesthetics-bg)",
    accentText: "var(--cluster-aesthetics-text)",
    pillClassName: "bg-[var(--cluster-aesthetics-bg)] text-[var(--cluster-aesthetics-text)]",
  },
};

export const CONFIDENCE_CONFIG: Record<
  ClusterCoverage["level"],
  { label: string; description: string }
> = {
  provisional: {
    label: "Provisional",
    description: "Limited markers available",
  },
  indicative: {
    label: "Indicative",
    description: "Moderate marker coverage",
  },
  solid: {
    label: "Solid",
    description: "Good marker coverage",
  },
  no_data: {
    label: "No data",
    description: "No markers entered for this cluster",
  },
};

export type NonBloodPredictor = { name: string; tier: 1 | 2 | 3 };
export type NonBloodGroup = {
  subCategory: string;
  predictors: NonBloodPredictor[];
};

export const NON_BLOOD_PREDICTORS: Record<Cluster, NonBloodGroup[]> = {
  longevity: [
    {
      subCategory: "Cancer risk",
      predictors: [
        { name: "FIT", tier: 1 },
        { name: "Cervical HPV self-sample", tier: 1 },
        { name: "BRCA1/2 or Lynch genetics", tier: 2 },
      ],
    },
    {
      subCategory: "Cardiovascular structural risk",
      predictors: [
        { name: "CAC score", tier: 1 },
        { name: "Blood pressure", tier: 1 },
        { name: "Resting heart rate", tier: 2 },
        { name: "Carotid IMT", tier: 3 },
      ],
    },
    {
      subCategory: "Liver fibrosis",
      predictors: [
        { name: "FibroScan", tier: 1 },
        { name: "MR-Elastography", tier: 2 },
      ],
    },
  ],
  physical: [
    {
      subCategory: "Bone health",
      predictors: [
        { name: "DXA BMD", tier: 1 },
        { name: "FRAX", tier: 1 },
        { name: "TBS", tier: 2 },
      ],
    },
    {
      subCategory: "Strength and lean mass",
      predictors: [
        { name: "Grip strength", tier: 1 },
        { name: "Sit-to-stand", tier: 1 },
        { name: "DXA ALMI", tier: 1 },
        { name: "Gait speed", tier: 2 },
      ],
    },
    {
      subCategory: "Cardiorespiratory fitness",
      predictors: [
        { name: "VO2max", tier: 1 },
        { name: "Resting heart rate", tier: 1 },
        { name: "HRV", tier: 2 },
        { name: "Heart rate recovery", tier: 2 },
      ],
    },
    {
      subCategory: "Mobility and joints",
      predictors: [
        { name: "Sit-and-reach", tier: 1 },
        { name: "Body weight", tier: 1 },
        { name: "Single-leg balance", tier: 2 },
        { name: "HLA-B27", tier: 3 },
      ],
    },
  ],
  mind: [
    {
      subCategory: "Cognitive performance",
      predictors: [
        { name: "Cambridge Brain Sciences", tier: 1 },
        { name: "NIH Toolbox", tier: 1 },
        { name: "Cogstate", tier: 1 },
        { name: "Sleep latency", tier: 1 },
      ],
    },
    {
      subCategory: "Mood and emotional health",
      predictors: [
        { name: "PHQ-9", tier: 1 },
        { name: "GAD-7", tier: 1 },
        { name: "MADRS", tier: 1 },
        { name: "WHO-5", tier: 1 },
      ],
    },
    {
      subCategory: "Sleep quality",
      predictors: [
        { name: "Total sleep time", tier: 1 },
        { name: "Sleep efficiency", tier: 1 },
        { name: "WASO", tier: 1 },
        { name: "STOP-Bang", tier: 2 },
      ],
    },
    {
      subCategory: "Long-term brain health",
      predictors: [
        { name: "Blood pressure", tier: 1 },
        { name: "Audiometry", tier: 1 },
        { name: "APOE genotype", tier: 2 },
        { name: "Brain MRI volumetry", tier: 3 },
      ],
    },
  ],
  aesthetics: [
    {
      subCategory: "Skin appearance",
      predictors: [
        { name: "Standardised photography", tier: 1 },
        { name: "Dermatology assessment", tier: 1 },
      ],
    },
    {
      subCategory: "Body composition",
      predictors: [
        { name: "DEXA body fat", tier: 1 },
        { name: "DEXA regional fat", tier: 1 },
        { name: "Waist circumference", tier: 1 },
        { name: "Bioimpedance", tier: 2 },
      ],
    },
    {
      subCategory: "Dental and oral",
      predictors: [
        { name: "Dental clinical exam", tier: 1 },
        { name: "Bitewing X-ray", tier: 2 },
      ],
    },
  ],
};

export const TIER_CHIP_CLASS: Record<1 | 2 | 3, string> = {
  1: "bg-[var(--tier-1-bg)] text-[var(--tier-1-text)]",
  2: "bg-[var(--tier-2-bg)] text-[var(--tier-2-text)]",
  3: "bg-[var(--tier-3-bg)] text-[var(--tier-3-text)]",
};
