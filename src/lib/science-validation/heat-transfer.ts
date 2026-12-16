import { validateNumericInputs } from "./validator";

export interface SensibleHeatInput {
  massKg: number;
  specificHeatJPerKgK: number;
  deltaTemperatureK: number;
}

export interface SensibleHeatResult {
  ok: boolean;
  heatJoules: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export interface ThermalConductionInput {
  thermalConductivityWPerMK: number;
  areaSquareMeters: number;
  deltaTemperatureK: number;
  thicknessMeters: number;
}

export interface ThermalConductionResult {
  ok: boolean;
  heatTransferRateWatts: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateSensibleHeat(
  input: SensibleHeatInput
): SensibleHeatResult {
  const formula = "Q = m * c_p * Delta T";
  const reference = "Sensible Heat Capacity Relation (Thermodynamics)";
  const assumptions = [
    "No phase change over temperature interval Delta T",
    "Constant mass m and specific heat capacity c_p over Delta T",
  ];

  const validation = validateNumericInputs([
    {
      name: "massKg",
      value: input.massKg,
      unit: "kg",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "specificHeatJPerKgK",
      value: input.specificHeatJPerKgK,
      unit: "J/(kg*K)",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "deltaTemperatureK",
      value: input.deltaTemperatureK,
      unit: "K",
      allowNegative: true,
      allowZero: true,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      heatJoules: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  return {
    ok: true,
    heatJoules: input.massKg * input.specificHeatJPerKgK * input.deltaTemperatureK,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}

export function calculateSteadyConductionRate(
  input: ThermalConductionInput
): ThermalConductionResult {
  const formula = "Q_dot = (k * A * Delta T) / L";
  const reference = "Fourier's Law of Heat Conduction (1D Steady State)";
  const assumptions = [
    "One-dimensional steady-state conduction through homogeneous planar wall of thickness L > 0",
    "Constant thermal conductivity k and cross-sectional area A > 0",
  ];

  const validation = validateNumericInputs([
    {
      name: "thermalConductivityWPerMK",
      value: input.thermalConductivityWPerMK,
      unit: "W/(m*K)",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "areaSquareMeters",
      value: input.areaSquareMeters,
      unit: "m^2",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "deltaTemperatureK",
      value: input.deltaTemperatureK,
      unit: "K",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "thicknessMeters",
      value: input.thicknessMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      heatTransferRateWatts: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  return {
    ok: true,
    heatTransferRateWatts:
      (input.thermalConductivityWPerMK *
        input.areaSquareMeters *
        input.deltaTemperatureK) /
      input.thicknessMeters,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
