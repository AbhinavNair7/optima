import { describe, expect, it } from "vitest";

import {
  convertFromDefaultUnit,
  convertToDefaultUnit,
} from "@/lib/utils/units";

const cases = [
  {
    markerId: "hba1c",
    defaultUnit: "mmol/mol",
    alternateUnit: "%",
    defaultValue: 42,
  },
  {
    markerId: "fasting-glucose",
    defaultUnit: "mmol/L",
    alternateUnit: "mg/dL",
    defaultValue: 5.4,
  },
  {
    markerId: "ldl-c",
    defaultUnit: "mmol/L",
    alternateUnit: "mg/dL",
    defaultValue: 2.6,
  },
  {
    markerId: "creatinine",
    defaultUnit: "umol/L",
    alternateUnit: "mg/dL",
    defaultValue: 88.4,
  },
  {
    markerId: "bilirubin",
    defaultUnit: "umol/L",
    alternateUnit: "mg/dL",
    defaultValue: 17.104,
  },
] as const;

describe("unit conversions", () => {
  it.each(cases)(
    "round-trips $markerId between $defaultUnit and $alternateUnit",
    ({ markerId, defaultUnit, alternateUnit, defaultValue }) => {
      const alternateValue = convertFromDefaultUnit(
        markerId,
        defaultValue,
        alternateUnit,
        defaultUnit,
      );
      const roundTrippedValue = convertToDefaultUnit(
        markerId,
        alternateValue,
        alternateUnit,
        defaultUnit,
      );

      expect(roundTrippedValue).toBeCloseTo(defaultValue, 5);
    },
  );
});
