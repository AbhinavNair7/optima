import { describe, expect, it } from "vitest";

import {
  hasAtMostTwoDecimals,
  validateDailyTestLimit,
  validatePlausibilityBounds,
} from "@/lib/utils/test-validation";

describe("test validation", () => {
  it("allows integer values", () => {
    expect(hasAtMostTwoDecimals(120)).toBe(true);
  });

  it("allows one decimal values despite floating point drift", () => {
    expect(hasAtMostTwoDecimals(1.1)).toBe(true);
  });

  it("allows two decimal values despite floating point drift", () => {
    expect(hasAtMostTwoDecimals(1.12)).toBe(true);
  });

  it("rejects values with more than two decimals", () => {
    expect(hasAtMostTwoDecimals(1.123)).toBe(false);
  });

  it("rejects non-finite values", () => {
    expect(hasAtMostTwoDecimals(Number.POSITIVE_INFINITY)).toBe(false);
    expect(hasAtMostTwoDecimals(Number.NaN)).toBe(false);
  });

  it("fails when a marker value is above plausibilityMax and names the marker", () => {
    expect(() =>
      validatePlausibilityBounds([
        {
          markerId: "apob",
          value: 8.01,
          unit: "g/L",
        },
      ]),
    ).toThrow("ApoB is above the maximum allowed value.");
  });

  it("allows a marker value at plausibilityMax", () => {
    expect(() =>
      validatePlausibilityBounds([
        {
          markerId: "apob",
          value: 8,
          unit: "g/L",
        },
      ]),
    ).not.toThrow();
  });

  it("allows a marker value below plausibilityMax", () => {
    expect(() =>
      validatePlausibilityBounds([
        {
          markerId: "apob",
          value: 7.99,
          unit: "g/L",
        },
      ]),
    ).not.toThrow();
  });

  it("allows test creation when today's count is 19", () => {
    expect(() => validateDailyTestLimit(19)).not.toThrow();
  });

  it("blocks test creation when today's count is 20", () => {
    expect(() => validateDailyTestLimit(20)).toThrow(
      "You've reached the daily limit of 20 tests.",
    );
  });
});
