import { describe, expect, it } from "vitest";

import markersJson from "@/data/markers.json";
import { buildStoryData, STORY_MARKERS } from "@/lib/landing/story-data";
import type { Marker } from "@/lib/types";

const markers = new Map(
  (markersJson as { markers: Marker[] }).markers.map((m) => [m.id, m] as const),
);

describe("landing story data", () => {
  const story = buildStoryData();

  it("keeps every illustrative value inside the lab reference range", () => {
    for (const { id, first, retest } of STORY_MARKERS) {
      const range = markers.get(id)?.referenceRange;
      expect(range, id).toBeDefined();
      // Story values are entered in the default unit, so the lab range must use it too.
      expect(range?.unit, id).toBe(markers.get(id)?.units.default);
      for (const value of [first, retest]) {
        if (range?.min !== null && range?.min !== undefined) expect(value, id).toBeGreaterThanOrEqual(range.min);
        if (range?.max !== null && range?.max !== undefined) expect(value, id).toBeLessThanOrEqual(range.max);
      }
    }
  });

  it("flags markers that are normal but off the optimal range", () => {
    const flagged = story.rows.filter((r) => r.first.status !== "optimal").map((r) => r.id);
    expect(flagged).toEqual(["apob", "hba1c", "hs-crp", "vitamin-d", "vitamin-b12"]);
  });

  it("moves every goal up on retest, as the story claims", () => {
    for (const ring of story.rings) {
      expect(ring.retest, ring.cluster).toBeGreaterThan(ring.first);
    }
  });

  it("keeps some markers off target after the retest, so the story stays believable", () => {
    const stillFlagged = story.rows.filter((r) => r.retest.status !== "optimal").map((r) => r.id);
    expect(stillFlagged).toEqual(["apob", "hs-crp", "vitamin-d"]);
  });

  it("lists each goal a marker feeds, from markers.json", () => {
    const apob = story.rows.find((r) => r.id === "apob");
    expect(apob?.clusters).toEqual(["longevity", "mind", "aesthetics"]);
  });
});
