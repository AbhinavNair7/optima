import { describe, expect, it } from "vitest";

import { clusterScoreSeries, markerSeries } from "@/lib/engine/trends";
import type { TestWithEntries } from "@/lib/results/all-tests-data";

function makeTest(
  id: string,
  date: string,
  entries: { markerId: string; value: number; unit: string }[],
): TestWithEntries {
  return {
    test: { id, test_date: date, created_at: `${date}T00:00:00Z` },
    entries,
  };
}

describe("clusterScoreSeries", () => {
  it("returns one point per test in the same order", () => {
    const tests = [
      makeTest("t1", "2024-01-01", [{ markerId: "apob", value: 0.7, unit: "g/L" }]),
      makeTest("t2", "2024-06-01", [{ markerId: "apob", value: 1.2, unit: "g/L" }]),
    ];

    const series = clusterScoreSeries(tests, "longevity");

    expect(series).toHaveLength(2);
    expect(series[0]).toMatchObject({ testId: "t1", date: "2024-01-01" });
    expect(series[1]).toMatchObject({ testId: "t2", date: "2024-06-01" });
    expect(series[0].score).toBeGreaterThan(series[1].score!);
  });

  it("returns score null for a test with no cluster markers", () => {
    const series = clusterScoreSeries(
      [makeTest("t1", "2024-01-01", [])],
      "longevity",
    );

    expect(series[0].score).toBeNull();
  });
});

describe("markerSeries", () => {
  it("only includes tests that contain the marker", () => {
    const tests = [
      makeTest("t1", "2024-01-01", [{ markerId: "apob", value: 0.7, unit: "g/L" }]),
      makeTest("t2", "2024-06-01", [{ markerId: "ferritin", value: 80, unit: "ng/mL" }]),
      makeTest("t3", "2024-12-01", [{ markerId: "apob", value: 1.2, unit: "g/L" }]),
    ];

    const series = markerSeries(tests, "apob", "longevity");

    expect(series).not.toBeNull();
    expect(series!.points.map((point) => point.testId)).toEqual(["t1", "t3"]);
  });

  it("uses cluster-specific optimum for ferritin", () => {
    const tests = [
      makeTest("t1", "2024-01-01", [
        { markerId: "ferritin", value: 30, unit: "ng/mL" },
      ]),
    ];

    const longevity = markerSeries(tests, "ferritin", "longevity")!;
    const physical = markerSeries(tests, "ferritin", "physical")!;

    expect(longevity.points[0].status).toBe("optimal");
    expect(physical.points[0].status).toBe("suboptimal");
    expect(longevity.optimum).not.toEqual(physical.optimum);
  });

  it("returns null when the marker is not in the cluster", () => {
    expect(markerSeries([], "unknown-marker-id", "longevity")).toBeNull();
  });
});
