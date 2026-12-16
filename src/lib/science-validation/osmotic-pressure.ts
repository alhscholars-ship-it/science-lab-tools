import { validateNumericInputs } from "./validator";

const MOLAR_GAS_CONSTANT_J_MOL_K = 8.314462618;

export interface OsmoticPressureInput {
  molarityMolPerL: number;
  temperatureKelvin: number;
  vantHoffFactorI?: number;
}

export interface OsmoticPressureResult {
  ok: boolean;
  osmoticPressurePa: number | null;
  osmoticPressureKpa: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateOsmoticPressure(
  input: OsmoticPressureInput
): OsmoticPressureResult {
  const vanTHoffFactor = input.vantHoffFactorI ?? 1;
  const formula =
    "Pi = i * M * R * T (with M in mol/L -> mol/m^3 via * 1000); R = 8.314462618 J/(mol*K)";
  const reference =
    "Van 't Hoff Equation for Ideal Dilute Solutions (Physical & Biochemistry)";
  const assumptions = [
    "Dilute ideal solution across a semipermeable membrane with molarity M >= 0 mol/L, van 't Hoff factor i > 0, and T > 0 K",
    "1 mol/L = 1000 mol/m^3 so Pi = i * (M * 1000) * R * T yields Pascals (Pa)",
  ];

  const validation = validateNumericInputs([
    {
      name: "molarityMolPerL",
      value: input.molarityMolPerL,
      unit: "mol/L",
      min: 0,
      allowZero: true,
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
      name: "vantHoffFactorI",
      value: vanTHoffFactor,
      unit: "i",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      osmoticPressurePa: null,
      osmoticPressureKpa: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const molarConcentrationMolPerM3 = input.molarityMolPerL * 1000;
  const osmoticPressurePa =
    vanTHoffFactor *
    molarConcentrationMolPerM3 *
    MOLAR_GAS_CONSTANT_J_MOL_K *
    input.temperatureKelvin;
  const osmoticPressureKpa = osmoticPressurePa / 1000;

  return {
    ok: true,
    osmoticPressurePa,
    osmoticPressureKpa,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
