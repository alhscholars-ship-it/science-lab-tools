import { validateNumericInputs } from "./validator";

export interface RadioactiveDecayInput {
  initialAmount: number;
  halfLifeSeconds: number;
  elapsedTimeSeconds: number;
  unit?: string;
}

export interface RadioactiveDecayResult {
  ok: boolean;
  remainingAmount: number | null;
  decayConstantPerSec: number | null;
  fractionRemaining: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateRadioactiveDecay(
  input: RadioactiveDecayInput
): RadioactiveDecayResult {
  const unit = input.unit?.trim() || "nuclei_or_mass";
  const formula = "N(t) = N_0 * exp(-lambda * t); lambda = ln(2) / t_(1/2)";
  const reference = "First-Order Radioactive Decay Law (IUPAC / Nuclear Physics)";
  const assumptions = [
    "Constant decay probability per unit time (no induced transmutation)",
    "Elapsed time t >= 0 and half-life t_(1/2) > 0",
  ];

  const validation = validateNumericInputs([
    {
      name: "initialAmount",
      value: input.initialAmount,
      unit,
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "halfLifeSeconds",
      value: input.halfLifeSeconds,
      unit: "s",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "elapsedTimeSeconds",
      value: input.elapsedTimeSeconds,
      unit: "s",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      remainingAmount: null,
      decayConstantPerSec: null,
      fractionRemaining: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const decayConstantPerSec = Math.LN2 / input.halfLifeSeconds;
  const fractionRemaining = Math.exp(-decayConstantPerSec * input.elapsedTimeSeconds);
  const remainingAmount = input.initialAmount * fractionRemaining;

  return {
    ok: true,
    remainingAmount,
    decayConstantPerSec,
    fractionRemaining,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
