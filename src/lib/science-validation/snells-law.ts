import { validateNumericInputs } from "./validator";
import { convertAngleToRadians, type AngleUnit } from "./units";

export interface SnellsLawInput {
  refractiveIndex1: number;
  refractiveIndex2: number;
  incidentAngle: number;
  angleUnit?: AngleUnit;
}

export interface SnellsLawResult {
  ok: boolean;
  totalInternalReflection: boolean;
  refractedAngleDegrees: number | null;
  criticalAngleDegrees: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateSnellsLaw(input: SnellsLawInput): SnellsLawResult {
  const angleUnit: AngleUnit = input.angleUnit ?? "deg";
  const formula = "n_1 * sin(theta_1) = n_2 * sin(theta_2); theta_c = arcsin(n_2 / n_1) (for n_1 > n_2)";
  const reference = "Snell-Descartes Law of Refraction & Total Internal Reflection (Optics)";
  const assumptions = [
    "Refractive indices n_1 >= 1 and n_2 >= 1 for isotropic non-magnetic media",
    "Incident angle theta_1 measured relative to surface normal in [0, 90) degrees",
  ];

  const angleConv = convertAngleToRadians(input.incidentAngle, angleUnit);
  const errors: string[] = [];
  if (!angleConv.ok && angleConv.error) {
    errors.push(angleConv.error);
  }

  const theta1Rad = angleConv.valueRad ?? Number.NaN;
  const validation = validateNumericInputs([
    {
      name: "refractiveIndex1",
      value: input.refractiveIndex1,
      unit: "n",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "refractiveIndex2",
      value: input.refractiveIndex2,
      unit: "n",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "incidentAngleRad",
      value: theta1Rad,
      unit: "rad",
      min: 0,
      max: Math.PI / 2,
      allowZero: true,
      allowNegative: false,
    },
  ]);

  errors.push(...validation.errors);
  if (errors.length > 0) {
    return {
      ok: false,
      totalInternalReflection: false,
      refractedAngleDegrees: null,
      criticalAngleDegrees: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const criticalAngleDegrees =
    input.refractiveIndex1 > input.refractiveIndex2
      ? (Math.asin(input.refractiveIndex2 / input.refractiveIndex1) * 180) / Math.PI
      : null;

  const sinTheta2 =
    (input.refractiveIndex1 / input.refractiveIndex2) * Math.sin(theta1Rad);

  if (sinTheta2 > 1) {
    return {
      ok: true,
      totalInternalReflection: true,
      refractedAngleDegrees: null,
      criticalAngleDegrees,
      formula,
      reference,
      assumptions,
      errors: [],
    };
  }

  const clampedSin = Math.min(1, Math.max(-1, sinTheta2));
  const refractedAngleDegrees = (Math.asin(clampedSin) * 180) / Math.PI;

  return {
    ok: true,
    totalInternalReflection: false,
    refractedAngleDegrees,
    criticalAngleDegrees,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
