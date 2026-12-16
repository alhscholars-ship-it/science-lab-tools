import { validateNumericInputs } from "./validator";

const RAD_TO_DEG = 180 / Math.PI;

export interface BrewsterCriticalAngleInput {
  incidentRefractiveIndex: number;
  refractedRefractiveIndex: number;
}

export interface BrewsterCriticalAngleResult {
  ok: boolean;
  brewsterAngleRadians: number | null;
  brewsterAngleDegrees: number | null;
  criticalAngleRadians: number | null;
  criticalAngleDegrees: number | null;
  totalInternalReflectionPossible: boolean;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateBrewsterAndCriticalAngle(
  input: BrewsterCriticalAngleInput
): BrewsterCriticalAngleResult {
  const formula =
    "tan(theta_B) = n_2 / n_1; sin(theta_c) = n_2 / n_1 (only when n_1 > n_2)";
  const reference =
    "Brewster Polarization Angle & Critical Angle for Total Internal Reflection (Physical Optics)";
  const assumptions = [
    "Non-magnetic isotropic dielectric interface with refractive indices n_1 > 0 and n_2 > 0",
    "Total internal reflection critical angle exists only when n_1 > n_2 (ratio n_2 / n_1 < 1)",
  ];

  const validation = validateNumericInputs([
    {
      name: "incidentRefractiveIndex",
      value: input.incidentRefractiveIndex,
      unit: "n_1",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "refractedRefractiveIndex",
      value: input.refractedRefractiveIndex,
      unit: "n_2",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      brewsterAngleRadians: null,
      brewsterAngleDegrees: null,
      criticalAngleRadians: null,
      criticalAngleDegrees: null,
      totalInternalReflectionPossible: false,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const indexRatio =
    input.refractedRefractiveIndex / input.incidentRefractiveIndex;
  const brewsterAngleRadians = Math.atan(indexRatio);
  const brewsterAngleDegrees = brewsterAngleRadians * RAD_TO_DEG;

  const tirPossible = input.incidentRefractiveIndex > input.refractedRefractiveIndex;
  const criticalAngleRadians = tirPossible ? Math.asin(indexRatio) : null;
  const criticalAngleDegrees =
    criticalAngleRadians !== null ? criticalAngleRadians * RAD_TO_DEG : null;

  return {
    ok: true,
    brewsterAngleRadians,
    brewsterAngleDegrees,
    criticalAngleRadians,
    criticalAngleDegrees,
    totalInternalReflectionPossible: tirPossible,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
