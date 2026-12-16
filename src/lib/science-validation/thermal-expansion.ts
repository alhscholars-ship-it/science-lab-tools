import { validateNumericInputs } from "./validator";

export interface ThermalExpansionInput {
  initialLengthMeters: number;
  linearExpansionCoeffPerK: number;
  temperatureChangeKelvin: number;
  initialVolumeCubicMeters?: number;
  volumetricExpansionCoeffPerK?: number;
  youngsModulusPa?: number;
}

export interface ThermalExpansionResult {
  ok: boolean;
  deltaLengthMeters: number | null;
  finalLengthMeters: number | null;
  deltaVolumeCubicMeters: number | null;
  constrainedThermalStressPa: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateThermalExpansion(
  input: ThermalExpansionInput
): ThermalExpansionResult {
  const beta =
    input.volumetricExpansionCoeffPerK ?? 3 * input.linearExpansionCoeffPerK;

  const formula =
    "delta_L = alpha * L_0 * delta_T; delta_V = beta * V_0 * delta_T; sigma_th = E * alpha * |delta_T|";
  const reference =
    "Linear & Volumetric Thermal Expansion and Constrained Thermal Stress (Solid Mechanics)";
  const assumptions = [
    "Isotropic solid with initial length L_0 > 0 m, linear coefficient alpha >= 0 K^-1, and temperature change delta_T (K or delta_C)",
    "When volumetricExpansionCoeffPerK is omitted, beta = 3 * alpha; constrained stress applies when youngsModulusPa >= 0 Pa",
  ];

  const checks = [
    {
      name: "initialLengthMeters",
      value: input.initialLengthMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "linearExpansionCoeffPerK",
      value: input.linearExpansionCoeffPerK,
      unit: "1/K",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "temperatureChangeKelvin",
      value: input.temperatureChangeKelvin,
      unit: "K",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "volumetricExpansionCoeffPerK",
      value: beta,
      unit: "1/K",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ];

  if (input.initialVolumeCubicMeters !== undefined) {
    checks.push({
      name: "initialVolumeCubicMeters",
      value: input.initialVolumeCubicMeters,
      unit: "m^3",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  if (input.youngsModulusPa !== undefined) {
    checks.push({
      name: "youngsModulusPa",
      value: input.youngsModulusPa,
      unit: "Pa",
      min: 0,
      allowZero: true,
      allowNegative: false,
    });
  }

  const validation = validateNumericInputs(checks);
  if (!validation.valid) {
    return {
      ok: false,
      deltaLengthMeters: null,
      finalLengthMeters: null,
      deltaVolumeCubicMeters: null,
      constrainedThermalStressPa: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const deltaLengthMeters =
    input.linearExpansionCoeffPerK *
    input.initialLengthMeters *
    input.temperatureChangeKelvin;
  const finalLengthMeters = input.initialLengthMeters + deltaLengthMeters;

  const deltaVolumeCubicMeters =
    input.initialVolumeCubicMeters !== undefined
      ? beta * input.initialVolumeCubicMeters * input.temperatureChangeKelvin
      : null;

  const constrainedThermalStressPa =
    input.youngsModulusPa !== undefined
      ? input.youngsModulusPa *
        input.linearExpansionCoeffPerK *
        Math.abs(input.temperatureChangeKelvin)
      : null;

  return {
    ok: true,
    deltaLengthMeters,
    finalLengthMeters,
    deltaVolumeCubicMeters,
    constrainedThermalStressPa,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
