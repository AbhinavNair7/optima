// Lab-report grouping for the entry form. Buckets each marker's raw `category`
// (see /data/markers.json) into a neutral, country-agnostic display group so the
// form reads like an NHS or US lab report. Display only — no scoring or optima here.

export type CategoryGroupId =
  | "blood-count"
  | "lipids"
  | "liver"
  | "kidney"
  | "thyroid"
  | "iron"
  | "blood-sugar"
  | "hormones"
  | "vitamins-minerals"
  | "other";

export const CATEGORY_GROUP_ORDER: CategoryGroupId[] = [
  "blood-count",
  "lipids",
  "liver",
  "kidney",
  "thyroid",
  "iron",
  "blood-sugar",
  "hormones",
  "vitamins-minerals",
  "other",
];

export const CATEGORY_GROUP_CONFIG: Record<CategoryGroupId, { label: string }> = {
  "blood-count": { label: "Blood Count" },
  lipids: { label: "Cholesterol & Lipids" },
  liver: { label: "Liver" },
  kidney: { label: "Kidney" },
  thyroid: { label: "Thyroid" },
  iron: { label: "Iron" },
  "blood-sugar": { label: "Blood Sugar" },
  hormones: { label: "Hormones" },
  "vitamins-minerals": { label: "Vitamins & Minerals" },
  other: { label: "Other markers" },
};

// Maps a raw `marker.category` value to its display group. The four single-marker
// categories (Inflammation, Methylation, Fatty acids, Recovery) and anything
// unmapped fall into "Other markers", so a future category never silently vanishes.
const CATEGORY_TO_GROUP: Record<string, CategoryGroupId> = {
  "Blood count": "blood-count",
  Lipids: "lipids",
  Liver: "liver",
  Kidney: "kidney",
  Thyroid: "thyroid",
  Iron: "iron",
  Metabolic: "blood-sugar",
  Hormones: "hormones",
  Micronutrients: "vitamins-minerals",
};

export function categoryToGroupId(category: string): CategoryGroupId {
  return CATEGORY_TO_GROUP[category] ?? "other";
}
