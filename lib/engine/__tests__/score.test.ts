import { describe, expect, it } from "vitest";

import {
  confidenceLevelForCoverage,
  coverageForCluster,
  scoreAgainstOptimum,
  scoreCluster,
  scoreMarker,
} from "@/lib/engine/score";

describe("scoreMarker", () => {
  it("scores ApoB 0.7 g/L as optimal for Live Longer", () => {
    expect(scoreMarker("apob", 0.7, "g/L").longevity.status).toBe("optimal");
  });

  it("scores ApoB 1.2 g/L as over for Live Longer", () => {
    expect(scoreMarker("apob", 1.2, "g/L").longevity.status).toBe("over");
  });

  it("scores ferritin 30 by cluster-specific optima", () => {
    const scores = scoreMarker("ferritin", 30, "ng/mL");

    expect(scores.physical.status).toBe("suboptimal");
    expect(scores.aesthetics.status).toBe("suboptimal");
    expect(scores.longevity.status).toBe("optimal");
  });

  it("scores ferritin 80 as optimal for Move Freely and Look Better", () => {
    const scores = scoreMarker("ferritin", 80, "ng/mL");

    expect(scores.physical.status).toBe("optimal");
    expect(scores.aesthetics.status).toBe("optimal");
  });

  it("scores HbA1c 42 mmol/mol as over for Live Longer", () => {
    expect(scoreMarker("hba1c", 42, "mmol/mol").longevity.status).toBe("over");
  });

  it("scores TSH against the source-aligned 1.9 to 2.9 mIU/L optimum", () => {
    expect(scoreMarker("tsh", 1.9, "mIU/L").longevity.status).toBe("optimal");
    expect(scoreMarker("tsh", 2.9, "mIU/L").longevity.status).toBe("optimal");
    expect(scoreMarker("tsh", 1.8, "mIU/L").longevity.status).toBe(
      "suboptimal",
    );
    expect(scoreMarker("tsh", 3.0, "mIU/L").longevity.status).toBe("over");
  });

  it("converts HbA1c 6.0 percent and scores it as over for Live Longer", () => {
    expect(scoreMarker("hba1c", 6.0, "%").longevity.status).toBe("over");
  });

  it("scores two-sided markers as 100 at exactly min and max", () => {
    expect(scoreMarker("hba1c", 31, "mmol/mol").longevity.score).toBe(100);
    expect(scoreMarker("hba1c", 36, "mmol/mol").longevity.score).toBe(100);
  });

  it("scores two-sided markers as 0 one full width past either edge", () => {
    expect(scoreMarker("hba1c", 26, "mmol/mol").longevity.score).toBe(0);
    expect(scoreMarker("hba1c", 41, "mmol/mol").longevity.score).toBe(0);
    expect(scoreMarker("hba1c", 46, "mmol/mol").longevity.score).toBe(0);
  });

  it("does not divide by zero when min equals max", () => {
    expect(scoreAgainstOptimum(10, { min: 10, max: 10 })).toBe(100);
    expect(scoreAgainstOptimum(11, { min: 10, max: 10 })).toBe(0);
  });

  it("keeps max-only marker scoring unchanged", () => {
    expect(scoreMarker("apob", 0.8, "g/L").longevity.score).toBe(100);
    expect(scoreMarker("apob", 0.6, "g/L").longevity.score).toBe(100);
    expect(scoreMarker("apob", 1.2, "g/L").longevity.score).toBe(50);
  });

  it("keeps min-only marker scoring unchanged", () => {
    expect(scoreMarker("egfr-cys", 90, "mL/min/1.73 m2").longevity.score).toBe(
      100,
    );
    expect(scoreMarker("egfr-cys", 45, "mL/min/1.73 m2").longevity.score).toBe(
      50,
    );
    expect(scoreMarker("egfr-cys", 100, "mL/min/1.73 m2").longevity.score).toBe(
      100,
    );
  });
});

describe("scoreCluster", () => {
  it("returns scored markers and missing tier 1 markers for a cluster", () => {
    const result = scoreCluster(
      [
        { markerId: "apob", value: 0.7, unit: "g/L" },
        { markerId: "hba1c", value: 33.5, unit: "mmol/mol" },
      ],
      "longevity",
    );

    expect(result.markers).toHaveLength(2);
    expect(result.score).not.toBeNull();
    expect(result.missingTier1).toContain("lpa");
    expect(result.missingTier1).not.toContain("apob");
  });

  it("uses tier-weighted averages over entered markers only", () => {
    const result = scoreCluster(
      [
        { markerId: "hba1c", value: 39, unit: "mmol/mol" },
        { markerId: "magnesium", value: 1.0075, unit: "mmol/L" },
        { markerId: "tsat", value: 46.25, unit: "%" },
      ],
      "mind",
    );

    expect(result.markers.map((marker) => marker.score)).toEqual([40, 95, 95]);
    expect(result.score).toBe(58);
  });

  it("returns a score for clusters with only T2 and T3 markers entered", () => {
    const result = scoreCluster(
      [
        { markerId: "active-b12", value: 50, unit: "pmol/L" },
        { markerId: "magnesium", value: 0.9, unit: "mmol/L" },
      ],
      "mind",
    );

    expect(result.score).toBe(100);
    expect(coverageForCluster(["active-b12", "magnesium"], "mind").level).toBe(
      "provisional",
    );
  });

  it("returns a no-data state for clusters with no entered markers", () => {
    const result = scoreCluster([], "longevity");

    expect(result.score).toBeNull();
    expect(result.markers).toEqual([]);
    expect(coverageForCluster([], "longevity").level).toBe("no_data");
  });

  it("uses the marker tier for the selected cluster", () => {
    const longevity = scoreCluster(
      [
        { markerId: "apob", value: 1.2, unit: "g/L" },
        { markerId: "hba1c", value: 33.5, unit: "mmol/mol" },
      ],
      "longevity",
    );
    const aesthetics = scoreCluster(
      [
        { markerId: "apob", value: 1.2, unit: "g/L" },
        { markerId: "hba1c", value: 33.5, unit: "mmol/mol" },
      ],
      "aesthetics",
    );

    expect(longevity.score).toBe(75);
    expect(aesthetics.score).toBe(83);
  });
});

describe("coverageForCluster", () => {
  it("uses inclusive confidence boundaries at one third and two thirds", () => {
    expect(confidenceLevelForCoverage(1, 1 / 3)).toBe("indicative");
    expect(confidenceLevelForCoverage(1, 2 / 3)).toBe("indicative");
    expect(confidenceLevelForCoverage(1, 2 / 3 + 0.01)).toBe("solid");
    expect(confidenceLevelForCoverage(0, 1)).toBe("no_data");
  });

  it("calculates confidence from entered T1 coverage", () => {
    expect(
      coverageForCluster(["hba1c", "magnesium"], "mind").level,
    ).toBe("provisional");
    expect(
      coverageForCluster(
        [
          "hba1c",
          "apob",
          "fasting-insulin",
          "free-t4",
          "free-testosterone-men",
          "magnesium",
        ],
        "mind",
      ).level,
    ).toBe("indicative");
    expect(
      coverageForCluster(
        [
          "hba1c",
          "apob",
          "fasting-insulin",
          "free-t4",
          "free-testosterone-men",
          "homa-ir",
          "homocysteine",
          "hs-crp",
          "lpa",
          "omega-3-index",
        ],
        "mind",
      ).level,
    ).toBe("solid");
  });
});
