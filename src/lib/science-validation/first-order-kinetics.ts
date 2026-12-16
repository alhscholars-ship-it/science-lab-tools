import { validateNumericInputs } from "./validator";

export interface FirstOrderKineticsInput {
  initialConcentration: number;
  rateConstantPerSec: number;
  elapsedTimeSeconds: number;
  concentrationUnit?: string;
}

export interface FirstOrderKineticsResult {
  ok: boolean;
  remainingConcentration: number | null;
  halfLifeSeconds: number | null;
  fractionRemaining: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateFirstOrderKinetics(
  input: FirstOrderKineticsInput
): FirstOrderKineticsResult {
  const unit = input.concentrationUnit?.trim() || "mol/L";
  const formula = "[A](t) = [A]_0 * exp(-k * t); t_(1/2) = ln(2) / k";
  const reference = "IUPAC First-Order Chemical Kinetics Rate Law";
  const assumptions = [
    "Elementary or pseudo-first-order reaction with constant rate constant k > 0 at fixed temperature",
    "Initial concentration [A]_0 > 0 and elapsed time t >= 0",
  ];

  const validation = validateNumericInputs([
    {
      name: "initialConcentration",
      value: input.initialConcentration,
      unit,
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "rateConstantPerSec",
      value: input.rateConstantPerSec,
      unit: "s^-1",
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
      remainingConcentration: null,
      halfLifeSeconds: null,
      fractionRemaining: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const fractionRemaining = Math.exp(-input.rateConstantPerSec * input.elapsedTimeSeconds);
  const remainingConcentration = input.initialConcentration * fractionRemaining;
  const halfLifeSeconds = Math.LN2 / input.rateConstantPerSec;

  return {
    ok: true,
    remainingConcentration,
    halfLifeSeconds,
    fractionRemaining,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
