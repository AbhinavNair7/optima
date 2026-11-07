import markersJson from "@/data/markers.json";
import type { Marker } from "@/lib/types";
import { convertToDefaultUnit } from "@/lib/utils/units";

const markersData = markersJson as { markers: Marker[] };
const markerById = new Map(markersData.markers.map((marker) => [marker.id, marker]));
const DAILY_TEST_LIMIT = 20;
const TWO_DECIMAL_SCALE = 100;
const DECIMAL_TOLERANCE = 1e-9;

export type TestValidationEntry = {
  markerId: string;
  value: number;
  unit: string;
};

export function hasAtMostTwoDecimals(value: number) {
  if (!Number.isFinite(value)) {
    return false;
  }

  const scaledValue = value * TWO_DECIMAL_SCALE;

  return (
    Math.abs(scaledValue - Math.round(scaledValue)) < DECIMAL_TOLERANCE
  );
}

export function validatePlausibilityBounds(entries: TestValidationEntry[]) {
  for (const entry of entries) {
    const marker = markerById.get(entry.markerId);

    if (!marker) {
      throw new Error("Unknown marker.");
    }

    const valueInDefaultUnit = convertToDefaultUnit(
      marker.id,
      entry.value,
      entry.unit,
      marker.units.default,
    );

    if (valueInDefaultUnit > marker.plausibilityMax) {
      throw new Error(`${marker.name} is above the maximum allowed value.`);
    }
  }
}

export function validateDailyTestLimit(testsCreatedToday: number) {
  if (testsCreatedToday >= DAILY_TEST_LIMIT) {
    throw new Error("You've reached the daily limit of 20 tests.");
  }
}
