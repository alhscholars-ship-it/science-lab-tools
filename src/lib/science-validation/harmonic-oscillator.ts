import { validateNumericInputs } from "./validator";

const STANDARD_GRAVITY_M_S2 = 9.80665;

export interface SimplePendulumInput {
  lengthMeters: number;
  gravityMPerSec2?: number;
}

export interface MassSpringInput {
  massKg: number;
  springConstantNPerM: number;
}

export interface HarmonicOscillatorResult {
  ok: boolean;
  angularFrequencyRadPerSec: number | null;
  frequencyHz: number | null;
  periodSeconds: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateSimplePendulum(
  input: SimplePendulumInput
): HarmonicOscillatorResult {
  const g = input.gravityMPerSec2 ?? STANDARD_GRAVITY_M_S2;
  const formula = "omega = sqrt(g / L); T = 2 * pi * sqrt(L / g); f = 1 / T";
  const reference = "Small-Angle Simple Pendulum (Classical Mechanics)";
  const assumptions = [
    "Massless inextensible string of length L > 0 with bob mass concentrated at length L",
    "Small-angle approximation (theta_max << 1 rad) and uniform gravity g > 0 with negligible damping",
  ];

  const validation = validateNumericInputs([
    {
      name: "lengthMeters",
      value: input.lengthMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "gravityMPerSec2",
      value: g,
      unit: "m/s^2",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      angularFrequencyRadPerSec: null,
      frequencyHz: null,
      periodSeconds: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const angularFrequencyRadPerSec = Math.sqrt(g / input.lengthMeters);
  const periodSeconds = (2 * Math.PI) / angularFrequencyRadPerSec;
  const frequencyHz = 1 / periodSeconds;

  return {
    ok: true,
    angularFrequencyRadPerSec,
    frequencyHz,
    periodSeconds,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}

export function calculateMassSpringOscillator(
  input: MassSpringInput
): HarmonicOscillatorResult {
  const formula = "omega = sqrt(k / m); T = 2 * pi * sqrt(m / k); f = 1 / T";
  const reference = "Undamped Hookean Mass-Spring Oscillator (Classical Mechanics)";
  const assumptions = [
    "Ideal linear spring obeying Hooke's law with spring constant k > 0 N/m and mass m > 0 kg",
    "Frictionless undamped motion with negligible spring mass",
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
      name: "springConstantNPerM",
      value: input.springConstantNPerM,
      unit: "N/m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      angularFrequencyRadPerSec: null,
      frequencyHz: null,
      periodSeconds: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const angularFrequencyRadPerSec = Math.sqrt(
    input.springConstantNPerM / input.massKg
  );
  const periodSeconds = (2 * Math.PI) / angularFrequencyRadPerSec;
  const frequencyHz = 1 / periodSeconds;

  return {
    ok: true,
    angularFrequencyRadPerSec,
    frequencyHz,
    periodSeconds,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
