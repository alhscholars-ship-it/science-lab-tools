import { validateNumericInputs } from "./validator";
import { convertAngleToRadians, type AngleUnit } from "./units";

const STANDARD_GRAVITY_M_S2 = 9.80665;

export interface InclinedPlaneInput {
  massKg: number;
  inclineAngle: number;
  angleUnit?: AngleUnit;
  kineticFrictionCoeff?: number;
  gravityMPerSec2?: number;
}

export interface InclinedPlaneResult {
  ok: boolean;
  normalForceNewtons: number | null;
  downslopeGravityNewtons: number | null;
  kineticFrictionNewtons: number | null;
  netDownslopeForceNewtons: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateInclinedPlane(
  input: InclinedPlaneInput
): InclinedPlaneResult {
  const angleUnit: AngleUnit = input.angleUnit ?? "deg";
  const muK = input.kineticFrictionCoeff ?? 0;
  const g = input.gravityMPerSec2 ?? STANDARD_GRAVITY_M_S2;
  const formula =
    "N = m * g * cos(theta); F_para = m * g * sin(theta); f_k = mu_k * N";
  const reference = "Classical Mechanics — Inclined Plane & Coulomb Kinetic Friction";
  const assumptions = [
    "Rigid block on a flat incline with angle theta in [0, 90) degrees above horizontal",
    "Kinetic friction f_k = mu_k * N modeled as opposing downslope motion when block slides down",
  ];

  const angleConv = convertAngleToRadians(input.inclineAngle, angleUnit);
  const errors: string[] = [];
  if (!angleConv.ok && angleConv.error) {
    errors.push(angleConv.error);
  }

  const thetaRad = angleConv.valueRad ?? Number.NaN;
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
      name: "inclineAngleRad",
      value: thetaRad,
      unit: "rad",
      min: 0,
      max: Math.PI / 2,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "kineticFrictionCoeff",
      value: muK,
      unit: "mu_k",
      min: 0,
      allowZero: true,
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

  errors.push(...validation.errors);
  if (errors.length > 0) {
    return {
      ok: false,
      normalForceNewtons: null,
      downslopeGravityNewtons: null,
      kineticFrictionNewtons: null,
      netDownslopeForceNewtons: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const weight = input.massKg * g;
  const normalForceNewtons = weight * Math.cos(thetaRad);
  const downslopeGravityNewtons = weight * Math.sin(thetaRad);
  const kineticFrictionNewtons = muK * normalForceNewtons;
  const netDownslopeForceNewtons =
    downslopeGravityNewtons > 0
      ? Math.max(0, downslopeGravityNewtons - kineticFrictionNewtons)
      : 0;

  return {
    ok: true,
    normalForceNewtons,
    downslopeGravityNewtons,
    kineticFrictionNewtons,
    netDownslopeForceNewtons,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
