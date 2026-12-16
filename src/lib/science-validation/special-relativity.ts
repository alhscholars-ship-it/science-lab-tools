import { validateNumericInputs } from "./validator";

const SPEED_OF_LIGHT_M_S = 299792458;

export interface SpecialRelativityInput {
  velocityMetersPerSec: number;
  properTimeSeconds?: number;
  properLengthMeters?: number;
  restMassKg?: number;
}

export interface SpecialRelativityResult {
  ok: boolean;
  betaVelocityRatio: number | null;
  lorentzFactorGamma: number | null;
  dilatedTimeSeconds: number | null;
  contractedLengthMeters: number | null;
  restEnergyJoules: number | null;
  totalEnergyJoules: number | null;
  kineticEnergyJoules: number | null;
  relativisticMomentumKgMPerS: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateSpecialRelativity(
  input: SpecialRelativityInput
): SpecialRelativityResult {
  const formula =
    "beta = v / c; gamma = 1 / sqrt(1 - beta^2); delta_t = gamma * delta_t_0; L = L_0 / gamma; E = gamma * m * c^2";
  const reference =
    "Special Relativity Kinematic & Dynamic Transformations (Einstein 1905 / CODATA c)";
  const assumptions = [
    "Inertial frames in flat Minkowski spacetime with subluminal speed 0 <= v < c (c = 299,792,458 m/s)",
    "Optional proper time delta_t_0 >= 0 s, proper length L_0 >= 0 m, and rest mass m >= 0 kg",
  ];

  const checks = [
    {
      name: "velocityMetersPerSec",
      value: input.velocityMetersPerSec,
      unit: "m/s",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ];

  if (input.properTimeSeconds !== undefined) {
    checks.push({
      name: "properTimeSeconds",
      value: input.properTimeSeconds,
      unit: "s",
      min: 0,
      allowZero: true,
      allowNegative: false,
    });
  }

  if (input.properLengthMeters !== undefined) {
    checks.push({
      name: "properLengthMeters",
      value: input.properLengthMeters,
      unit: "m",
      min: 0,
      allowZero: true,
      allowNegative: false,
    });
  }

  if (input.restMassKg !== undefined) {
    checks.push({
      name: "restMassKg",
      value: input.restMassKg,
      unit: "kg",
      min: 0,
      allowZero: true,
      allowNegative: false,
    });
  }

  const validation = validateNumericInputs(checks);
  const errors = [...validation.errors];

  if (
    Number.isFinite(input.velocityMetersPerSec) &&
    input.velocityMetersPerSec >= SPEED_OF_LIGHT_M_S
  ) {
    errors.push(
      "velocityMetersPerSec must be strictly less than the speed of light c (299792458 m/s)."
    );
  }

  if (errors.length > 0) {
    return {
      ok: false,
      betaVelocityRatio: null,
      lorentzFactorGamma: null,
      dilatedTimeSeconds: null,
      contractedLengthMeters: null,
      restEnergyJoules: null,
      totalEnergyJoules: null,
      kineticEnergyJoules: null,
      relativisticMomentumKgMPerS: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const betaVelocityRatio = input.velocityMetersPerSec / SPEED_OF_LIGHT_M_S;
  const lorentzFactorGamma =
    1 / Math.sqrt(1 - betaVelocityRatio * betaVelocityRatio);

  const dilatedTimeSeconds =
    input.properTimeSeconds !== undefined
      ? lorentzFactorGamma * input.properTimeSeconds
      : null;

  const contractedLengthMeters =
    input.properLengthMeters !== undefined
      ? input.properLengthMeters / lorentzFactorGamma
      : null;

  const cSquared = SPEED_OF_LIGHT_M_S * SPEED_OF_LIGHT_M_S;
  const restEnergyJoules =
    input.restMassKg !== undefined ? input.restMassKg * cSquared : null;
  const totalEnergyJoules =
    restEnergyJoules !== null ? lorentzFactorGamma * restEnergyJoules : null;
  const kineticEnergyJoules =
    restEnergyJoules !== null
      ? (lorentzFactorGamma - 1) * restEnergyJoules
      : null;
  const relativisticMomentumKgMPerS =
    input.restMassKg !== undefined
      ? lorentzFactorGamma * input.restMassKg * input.velocityMetersPerSec
      : null;

  return {
    ok: true,
    betaVelocityRatio,
    lorentzFactorGamma,
    dilatedTimeSeconds,
    contractedLengthMeters,
    restEnergyJoules,
    totalEnergyJoules,
    kineticEnergyJoules,
    relativisticMomentumKgMPerS,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
