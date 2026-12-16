import { validateNumericInputs } from "./validator";
import {
  convertAngleToRadians,
  convertLengthToMeters,
  convertSpeedToMps,
  type AngleUnit,
  type LengthUnit,
  type SpeedUnit,
} from "./units";

export interface ProjectileMotionInput {
  launchSpeed: number;
  speedUnit?: SpeedUnit;
  launchAngle: number;
  angleUnit?: AngleUnit;
  launchHeight?: number;
  heightUnit?: LengthUnit;
  gravityMps2?: number;
}

export interface ProjectileMotionResult {
  ok: boolean;
  flightTimeSeconds: number | null;
  horizontalRangeMeters: number | null;
  maxHeightMeters: number | null;
  impactSpeedMetersPerSec: number | null;
  formulaRange: string;
  formulaMaxHeight: string;
  formulaFlightTime: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateProjectileMotion(
  input: ProjectileMotionInput
): ProjectileMotionResult {
  const speedUnit: SpeedUnit = input.speedUnit ?? "m/s";
  const angleUnit: AngleUnit = input.angleUnit ?? "deg";
  const heightUnit: LengthUnit = input.heightUnit ?? "m";
  const g = input.gravityMps2 ?? 9.80665;

  const formulaRange = "R = v_0 * cos(theta) * t_flight";
  const formulaMaxHeight = "H_max = y_0 + (v_0 * sin(theta))^2 / (2 * g)";
  const formulaFlightTime =
    "t_flight = (v_y0 + sqrt(v_y0^2 + 2 * g * y_0)) / g";
  const reference = "Classical Kinematics under Uniform Gravitational Acceleration";
  const assumptions = [
    "Uniform downward gravitational acceleration g (default 9.80665 m/s^2)",
    "Negligible air resistance / drag and Earth curvature",
    "Flat landing surface at y = 0 with initial height y_0 >= 0",
  ];

  const speedConv = convertSpeedToMps(input.launchSpeed, speedUnit);
  const angleConv = convertAngleToRadians(input.launchAngle, angleUnit);
  const heightConv = convertLengthToMeters(input.launchHeight ?? 0, heightUnit);

  const conversionErrors: string[] = [];
  if (!speedConv.ok && speedConv.error) conversionErrors.push(speedConv.error);
  if (!angleConv.ok && angleConv.error) conversionErrors.push(angleConv.error);
  if (!heightConv.ok && heightConv.error) conversionErrors.push(heightConv.error);

  const v0 = speedConv.valueMps ?? Number.NaN;
  const theta = angleConv.valueRad ?? Number.NaN;
  const y0 = heightConv.valueMeters ?? Number.NaN;

  const validation = validateNumericInputs([
    {
      name: "launchSpeed",
      value: v0,
      unit: "m/s",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "launchAngleRad",
      value: theta,
      unit: "rad",
      min: 0,
      max: Math.PI / 2,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "launchHeight",
      value: y0,
      unit: "m",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "gravityMps2",
      value: g,
      unit: "m/s^2",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  const errors = [...conversionErrors, ...validation.errors];
  if (errors.length > 0) {
    return {
      ok: false,
      flightTimeSeconds: null,
      horizontalRangeMeters: null,
      maxHeightMeters: null,
      impactSpeedMetersPerSec: null,
      formulaRange,
      formulaMaxHeight,
      formulaFlightTime,
      reference,
      assumptions,
      errors,
    };
  }

  const vx = v0 * Math.cos(theta);
  const vy0 = v0 * Math.sin(theta);

  const flightTimeSeconds = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * y0)) / g;
  const horizontalRangeMeters = vx * flightTimeSeconds;
  const maxHeightMeters = y0 + (vy0 * vy0) / (2 * g);
  const vyImpact = vy0 - g * flightTimeSeconds;
  const impactSpeedMetersPerSec = Math.hypot(vx, vyImpact);

  return {
    ok: true,
    flightTimeSeconds,
    horizontalRangeMeters,
    maxHeightMeters,
    impactSpeedMetersPerSec,
    formulaRange,
    formulaMaxHeight,
    formulaFlightTime,
    reference,
    assumptions,
    errors: [],
  };
}
