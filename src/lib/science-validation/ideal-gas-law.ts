import { validateNumericInputs } from "./validator";

const MOLAR_GAS_CONSTANT_J_MOL_K = 8.314462618;

export interface IdealGasPressureInput {
  moles: number;
  volumeCubicMeters: number;
  temperatureKelvin: number;
}

export interface IdealGasPressureResult {
  ok: boolean;
  pressurePa: number | null;
  molarVolumeM3PerMol: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateIdealGasPressure(
  input: IdealGasPressureInput
): IdealGasPressureResult {
  const formula = "P = (n * R * T) / V; V_m = V / n; R = 8.314462618 J/(mol*K)";
  const reference = "Ideal Gas Equation of State (IUPAC Thermodynamics)";
  const assumptions = [
    "Ideal non-interacting point particles with amount n > 0 mol, volume V > 0 m^3, and temperature T > 0 K",
    "SI pressure returned in Pascals (Pa) and molar volume in m^3/mol",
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
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      pressurePa: null,
      molarVolumeM3PerMol: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const molarVolumeM3PerMol = input.volumeCubicMeters / input.moles;
  const pressurePa =
    (input.moles * MOLAR_GAS_CONSTANT_J_MOL_K * input.temperatureKelvin) /
    input.volumeCubicMeters;

  return {
    ok: true,
    pressurePa,
    molarVolumeM3PerMol,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
