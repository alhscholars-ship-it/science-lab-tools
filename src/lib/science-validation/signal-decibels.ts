import { validateNumericInputs } from "./validator";

export interface SignalDecibelsInput {
  signalPowerWatts: number;
  referencePowerWatts: number;
}

export interface SignalDecibelsResult {
  ok: boolean;
  powerRatio: number | null;
  decibels: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculatePowerDecibels(
  input: SignalDecibelsInput
): SignalDecibelsResult {
  const formula = "L_dB = 10 * log10(P / P_0)";
  const reference = "IEEE / IEC Logarithmic Power Ratio & Decibel Scale";
  const assumptions = [
    "Both signal power P and reference power P_0 are positive finite values in matching power units",
    "Power ratio P / P_0 >= 1 yields non-negative dB; 0 < P / P_0 < 1 yields negative dB",
  ];

  const validation = validateNumericInputs([
    {
      name: "signalPowerWatts",
      value: input.signalPowerWatts,
      unit: "W",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "referencePowerWatts",
      value: input.referencePowerWatts,
      unit: "W",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      powerRatio: null,
      decibels: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const powerRatio = input.signalPowerWatts / input.referencePowerWatts;
  const decibels = 10 * Math.log10(powerRatio);

  return {
    ok: true,
    powerRatio,
    decibels,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
