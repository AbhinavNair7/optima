const HBA1C_PERCENT_TO_MMOL_OFFSET = 2.15;
const HBA1C_PERCENT_TO_MMOL_FACTOR = 10.929;

type Converter = {
  toDefault: (value: number) => number;
  fromDefault: (value: number) => number;
};

const identity: Converter = {
  toDefault: (value) => value,
  fromDefault: (value) => value,
};

const converters: Record<string, Record<string, Converter>> = {
  hba1c: {
    "%": {
      toDefault: (value) =>
        (value - HBA1C_PERCENT_TO_MMOL_OFFSET) * HBA1C_PERCENT_TO_MMOL_FACTOR,
      fromDefault: (value) =>
        value / HBA1C_PERCENT_TO_MMOL_FACTOR + HBA1C_PERCENT_TO_MMOL_OFFSET,
    },
  },
  "fasting-glucose": {
    "mg/dL": {
      toDefault: (value) => value / 18.0182,
      fromDefault: (value) => value * 18.0182,
    },
  },
  "ldl-c": {
    "mg/dL": {
      toDefault: (value) => value / 38.67,
      fromDefault: (value) => value * 38.67,
    },
  },
  creatinine: {
    "mg/dL": {
      toDefault: (value) => value * 88.4,
      fromDefault: (value) => value / 88.4,
    },
  },
  bilirubin: {
    "mg/dL": {
      toDefault: (value) => value * 17.104,
      fromDefault: (value) => value / 17.104,
    },
  },
};

export function convertToDefaultUnit(
  markerId: string,
  value: number,
  unit: string,
  defaultUnit: string,
) {
  if (unit === defaultUnit) {
    return value;
  }

  return (converters[markerId]?.[unit] ?? identity).toDefault(value);
}

export function convertFromDefaultUnit(
  markerId: string,
  value: number,
  unit: string,
  defaultUnit: string,
) {
  if (unit === defaultUnit) {
    return value;
  }

  return (converters[markerId]?.[unit] ?? identity).fromDefault(value);
}
