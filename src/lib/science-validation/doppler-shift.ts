import { validateNumericInputs } from "./validator";

export interface DopplerShiftInput {
  sourceFrequencyHz: number;
  waveSpeedMetersPerSec: number;
  observerSpeedMetersPerSec?: number;
  sourceSpeedMetersPerSec?: number;
  observerApproachingSource?: boolean;
  sourceApproachingObserver?: boolean;
}

export interface DopplerShiftResult {
  ok: boolean;
  observedFrequencyHz: number | null;
  frequencyShiftHz: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateDopplerShift(
  input: DopplerShiftInput
): DopplerShiftResult {
  const vObs = input.observerSpeedMetersPerSec ?? 0;
  const vSrc = input.sourceSpeedMetersPerSec ?? 0;
  const obsApproaching = input.observerApproachingSource ?? false;
  const srcApproaching = input.sourceApproachingObserver ?? false;

  const formula =
    "f_obs = f_s * (c_w ± v_obs) / (c_w ∓ v_src); delta_f = f_obs - f_s";
  const reference =
    "Classical Acoustic / Mechanical Wave Doppler Effect (Stationary Medium)";
  const assumptions = [
    "Stationary propagation medium with wave speed c_w > 0 m/s and source frequency f_s > 0 Hz",
    "Sub-wave speeds 0 <= v_obs < c_w and 0 <= v_src < c_w; '+' in numerator for approaching observer, '-' in denominator for approaching source",
  ];

  const validation = validateNumericInputs([
    {
      name: "sourceFrequencyHz",
      value: input.sourceFrequencyHz,
      unit: "Hz",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "waveSpeedMetersPerSec",
      value: input.waveSpeedMetersPerSec,
      unit: "m/s",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "observerSpeedMetersPerSec",
      value: vObs,
      unit: "m/s",
      min: 0,
      max: input.waveSpeedMetersPerSec,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "sourceSpeedMetersPerSec",
      value: vSrc,
      unit: "m/s",
      min: 0,
      max: input.waveSpeedMetersPerSec,
      allowZero: true,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (
    Number.isFinite(input.waveSpeedMetersPerSec) &&
    Number.isFinite(vObs) &&
    vObs >= input.waveSpeedMetersPerSec
  ) {
    errors.push(
      "observerSpeedMetersPerSec must be strictly less than waveSpeedMetersPerSec."
    );
  }
  if (
    Number.isFinite(input.waveSpeedMetersPerSec) &&
    Number.isFinite(vSrc) &&
    vSrc >= input.waveSpeedMetersPerSec
  ) {
    errors.push(
      "sourceSpeedMetersPerSec must be strictly less than waveSpeedMetersPerSec."
    );
  }

  if (errors.length > 0) {
    return {
      ok: false,
      observedFrequencyHz: null,
      frequencyShiftHz: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const numeratorSpeed = obsApproaching
    ? input.waveSpeedMetersPerSec + vObs
    : input.waveSpeedMetersPerSec - vObs;
  const denominatorSpeed = srcApproaching
    ? input.waveSpeedMetersPerSec - vSrc
    : input.waveSpeedMetersPerSec + vSrc;

  const observedFrequencyHz =
    input.sourceFrequencyHz * (numeratorSpeed / denominatorSpeed);
  const frequencyShiftHz = observedFrequencyHz - input.sourceFrequencyHz;

  return {
    ok: true,
    observedFrequencyHz,
    frequencyShiftHz,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
