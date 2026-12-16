import { validateNumericInputs } from "./validator";

const MOLAR_GAS_CONSTANT_J_MOL_K = 8.314462618;

export interface VanDerWaalsInput {
  moles: number;
  volumeCubicMeters: number;
  temperatureKelvin: number;
  attractionCoeffA: number;
  covolumeCoeffB: number;
}

export interface VanDerWaalsResult {
  ok: boolean;
  pressurePa: number | null;
  idealPressurePa: number | null;
  excludedVolumeM3: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateVanDerWaalsPressure(
  input: VanDerWaalsInput
): VanDerWaalsResult {
  const formula =
    "P = (n * R * T) / (V - n * b) - a * (n / V)^2; R = 8.314462618 J/(mol*K)";
  const reference =
    "Van der Waals Equation of State for Non-Ideal Fluids (IUPAC Thermodynamics)";
  const assumptions = [
    "Amount n > 0 mol, volume V > 0 m^3, temperature T > 0 K, and excluded volume V > n * b",
    "Attraction parameter a >= 0 in Pa*m^6/mol^2 and covolume b >= 0 in m^3/mol",
  ];

  const validation = validateNumericInputs([
    {
      name: "moles",
      value: input.moles,
      unit: "mol",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "volumeCubicMeters",
      value: input.volumeCubicMeters,
      unit: "m^3",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "temperatureKelvin",
      value: input.temperatureKelvin,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "attractionCoeffA",
      value: input.attractionCoeffA,
      unit: "Pa*m^6/mol^2",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "covolumeCoeffB",
      value: input.covolumeCoeffB,
      unit: "m^3/mol",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  const excludedVolumeM3 =
    Number.isFinite(input.moles) && Number.isFinite(input.covolumeCoeffB)
      ? input.moles * input.covolumeCoeffB
      : Number.NaN;

  if (
    Number.isFinite(input.volumeCubicMeters) &&
    Number.isFinite(excludedVolumeM3) &&
    input.volumeCubicMeters <= excludedVolumeM3
  ) {
    errors.push(
      "volumeCubicMeters must be strictly greater than excluded volume (moles * covolumeCoeffB)."
    );
  }

  if (errors.length > 0) {
    return {
      ok: false,
      pressurePa: null,
      idealPressurePa: null,
      excludedVolumeM3: Number.isFinite(excludedVolumeM3)
        ? excludedVolumeM3
        : null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const idealPressurePa =
    (input.moles * MOLAR_GAS_CONSTANT_J_MOL_K * input.temperatureKelvin) /
    input.volumeCubicMeters;
  const repulsiveTermPa =
    (input.moles * MOLAR_GAS_CONSTANT_J_MOL_K * input.temperatureKelvin) /
    (input.volumeCubicMeters - excludedVolumeM3);
  const molarDensity = input.moles / input.volumeCubicMeters;
  const attractionCorrectionPa =
    input.attractionCoeffA * molarDensity * molarDensity;
  const pressurePa = repulsiveTermPa - attractionCorrectionPa;

  return {
    ok: true,
    pressurePa,
    idealPressurePa,
    excludedVolumeM3,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
