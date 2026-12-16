import { validateNumericInputs } from "./validator";

export interface RlcResonanceInput {
  inductanceHenries: number;
  capacitanceFarads: number;
  resistanceOhms: number;
}

export interface RlcResonanceResult {
  ok: boolean;
  resonantFrequencyHz: number | null;
  angularFrequencyRadPerSec: number | null;
  qualityFactor: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateRlcResonance(
  input: RlcResonanceInput
): RlcResonanceResult {
  const formula =
    "f_0 = 1 / (2 * pi * sqrt(L * C)); omega_0 = 2 * pi * f_0; Q = (1 / R) * sqrt(L / C)";
  const reference = "Series RLC Resonance & Quality Factor (AC Circuit Analysis)";
  const assumptions = [
    "Ideal passive components with inductance L > 0 H, capacitance C > 0 F, and series resistance R > 0 Ohm",
    "Natural/undamped resonant frequency approximation f_0 = 1 / (2*pi*sqrt(L*C))",
  ];

  const validation = validateNumericInputs([
    {
      name: "inductanceHenries",
      value: input.inductanceHenries,
      unit: "H",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "capacitanceFarads",
      value: input.capacitanceFarads,
      unit: "F",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "resistanceOhms",
      value: input.resistanceOhms,
      unit: "Ohm",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      resonantFrequencyHz: null,
      angularFrequencyRadPerSec: null,
      qualityFactor: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const angularFrequencyRadPerSec =
    1 / Math.sqrt(input.inductanceHenries * input.capacitanceFarads);
  const resonantFrequencyHz = angularFrequencyRadPerSec / (2 * Math.PI);
  const qualityFactor =
    (1 / input.resistanceOhms) *
    Math.sqrt(input.inductanceHenries / input.capacitanceFarads);

  return {
    ok: true,
    resonantFrequencyHz,
    angularFrequencyRadPerSec,
    qualityFactor,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
