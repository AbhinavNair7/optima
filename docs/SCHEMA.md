# SCHEMA — markers.json

## Purpose

Single static JSON file at `/data/markers.json` holding every Tier-1 marker the v1 product handles. Generated from `/docs/Bloodwork_Source_of_Truth.md`. Do not hand-edit after generation. Regenerate from source if changes needed.

## Schema

```ts
type Cluster = 'longevity' | 'physical' | 'mind' | 'aesthetics';

type Optimum = {
  min?: number;       // Lower bound of optimum range
  max?: number;       // Upper bound of optimum range
  aspirational?: number;  // Stretch target (e.g. ApoB <0.65)
  note?: string;      // Short clinical context, optional
};

type Citation = {
  title: string;           // Published source title
  url: string;             // Resolvable link, DOI preferred
};

type ClusterEntry = {
  tier: 1 | 2 | 3;
  optimum: Optimum;
  citation: Citation;      // Published source for this optimum. See docs/EVIDENCE-SOURCES.md
  subCategory?: string;    // Lab/system grouping, optional
  rationale?: string;      // Why it matters for this cluster, optional
  studySummary?: string;   // Evidence strength + summary, optional
};

type Marker = {
  id: string;              // kebab-case, stable, e.g. "apob"
  name: string;            // Display name, e.g. "ApoB"
  fullName: string;        // e.g. "Apolipoprotein B"
  category: string;        // Loose grouping for entry UI, e.g. "Lipids", "Iron", "Thyroid"
  units: {
    default: string;       // UK primary, e.g. "g/L"
    alternates: string[];  // e.g. ["mg/dL"]
  };
  clusters: Partial<Record<Cluster, ClusterEntry>>;
  panels: string[];        // Preset panels this marker appears in, e.g. ["thriva-active", "medichecks-ultimate"]
};
```

## Sample entries

```json
{
  "markers": [
    {
      "id": "apob",
      "name": "ApoB",
      "fullName": "Apolipoprotein B",
      "category": "Lipids",
      "units": { "default": "g/L", "alternates": ["mg/dL"] },
      "clusters": {
        "longevity": {
          "tier": 1,
          "optimum": { "max": 0.8, "aspirational": 0.65 },
          "citation": { "title": "Author et al., Journal Year", "url": "https://doi.org/..." },
          "rationale": "Causal driver of atherosclerotic risk."
        },
        "mind": {
          "tier": 1,
          "optimum": { "max": 0.8 },
          "citation": { "title": "Author et al., Journal Year", "url": "https://doi.org/..." },
          "rationale": "ApoB tracks midlife vascular contribution to dementia."
        }
      },
      "panels": ["thriva-advanced", "medichecks-premium"]
    },
    {
      "id": "hba1c",
      "name": "HbA1c",
      "fullName": "Glycated haemoglobin",
      "category": "Metabolic",
      "units": { "default": "mmol/mol", "alternates": ["%"] },
      "clusters": {
        "longevity": {
          "tier": 1,
          "optimum": { "max": 38, "aspirational": 36 },
          "citation": { "title": "Author et al., Journal Year", "url": "https://doi.org/..." }
        },
        "mind": {
          "tier": 1,
          "optimum": { "max": 38 },
          "citation": { "title": "Author et al., Journal Year", "url": "https://doi.org/..." }
        },
        "aesthetics": {
          "tier": 1,
          "optimum": { "max": 38 },
          "citation": { "title": "Author et al., Journal Year", "url": "https://doi.org/..." },
          "rationale": "Glycation drives skin AGE accumulation."
        }
      },
      "panels": ["thriva-active", "medichecks-ultimate", "nhs-routine"]
    },
    {
      "id": "ferritin",
      "name": "Ferritin",
      "fullName": "Ferritin",
      "category": "Iron",
      "units": { "default": "ng/mL", "alternates": ["ug/L"] },
      "clusters": {
        "longevity": {
          "tier": 2,
          "optimum": { "min": 30, "max": 200 },
          "citation": { "title": "Author et al., Journal Year", "url": "https://doi.org/..." },
          "rationale": "Avoid both deficiency and excess. Sex-specific."
        },
        "physical": {
          "tier": 1,
          "optimum": { "min": 50, "max": 100 },
          "citation": { "title": "Author et al., Journal Year", "url": "https://doi.org/..." },
          "rationale": "Endurance optimum band, higher floor for performance."
        },
        "mind": {
          "tier": 2,
          "optimum": { "min": 50 },
          "citation": { "title": "Author et al., Journal Year", "url": "https://doi.org/..." },
          "rationale": "Fatigue and RLS context. Higher if RLS."
        },
        "aesthetics": {
          "tier": 1,
          "optimum": { "min": 40, "aspirational": 70 },
          "citation": { "title": "Author et al., Journal Year", "url": "https://doi.org/..." },
          "rationale": "Hair regrowth anchor."
        }
      },
      "panels": ["thriva-active", "medichecks-ultimate", "nhs-routine"]
    }
  ]
}
```

## Generation rules

When converting source of truth to `markers.json`.

1. Include every marker that appears in any Tier-1 panel in section 6
2. For each marker, include every cluster appearance from section 4 (4.1 to 4.4)
3. For the 6 cluster-specific optimum markers in section 5.2, use those numbers per cluster
4. For all other markers, use the universal optimum from section 5.1 across all clusters where it appears
5. `citation` is the published source for the optimum (title + resolvable URL). See `docs/EVIDENCE-SOURCES.md`
6. `panels` is which preset panels include this marker. See `/data/panels.json` for panel definitions.
7. If unsure about a marker, flag it and stop, do not invent

## Panels file

`/data/panels.json` lists preset panels for the quick-fill dropdown.

```json
{
  "panels": [
    {
      "id": "thriva-active",
      "name": "Thriva Active",
      "markerIds": ["hba1c", "ferritin", "tsh", "vitamin-d", "..."]
    },
    {
      "id": "medichecks-ultimate",
      "name": "Medichecks Ultimate Performance",
      "markerIds": ["..."]
    },
    {
      "id": "nhs-routine",
      "name": "NHS routine",
      "markerIds": ["fbc", "u-and-e", "lft", "tsh", "hba1c", "..."]
    }
  ]
}
```

Panel definitions are best-effort, approximating common UK panels. The user can always override by ticking or unticking markers.

## Validation

After generation, the engine should pass these checks.

1. Every marker has at least one cluster entry
2. Every cluster entry has a tier and an optimum
3. Every cluster entry has a citation with a non-empty title and a resolvable URL
4. Marker IDs are unique and kebab-case
5. Default unit and alternates are non-empty strings
6. The 6 cluster-specific markers from source of truth section 5.2 have different numeric optimums across clusters (sanity check)
