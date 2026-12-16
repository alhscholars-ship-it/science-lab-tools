import { validateNumericInputs } from "./validator";
import { convertAngleToRadians, type AngleUnit } from "./units";

export interface LorentzForceInput {
  chargeCoulombs: number;
  speedMetersPerSec: number;
  magneticFieldTesla: number;
  angleBetweenVAndB?: number;
  angleUnit?: AngleUnit;
  particleMassKg?: number;
}

export interface LorentzForceResult {
  ok: boolean;
  magneticForceNewtons: number | null;
  cyclotronRadiusMeters: number | null;
  cyclotronFrequencyHz: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateLorentzForce(
  input: LorentzForceInput
): LorentzForceResult {
  const angleDegOrRad = input.angleBetweenVAndB ?? 90;
  const angleUnit: AngleUnit = input.angleUnit ?? "deg";
  const formula =
    "F_B = |q| * v * B * sin(theta); r_c = (m * v) / (|q| * B); f_c = (|q| * B) / (2 * pi * m)";
  const reference =
    "Magnetic Lorentz Force & Non-Relativistic Cyclotron Motion (Electromagnetism)";
  const assumptions = [
    "Uniform magnetic field B >= 0 T, speed v >= 0 m/s, and angle theta in [0, 180] degrees",
    "Cyclotron radius and frequency apply when particleMassKg > 0 kg, |q| > 0 C, B > 0 T, and sin(theta) > 0",
  ];

  const angleConv = convertAngleToRadians(angleDegOrRad, angleUnit);
  const errors: string[] = [];
  if (!angleConv.ok && angleConv.error) {
    errors.push(angleConv.error);
  }

  const thetaRad = angleConv.valueRad ?? Number.NaN;
  const checks = [
    {
      name: "chargeCoulombs",
      value: input.chargeCoulombs,
      unit: "C",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "speedMetersPerSec",
      value: input.speedMetersPerSec,
      unit: "m/s",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "magneticFieldTesla",
      value: input.magneticFieldTesla,
      unit: "T",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "angleBetweenVAndBRad",
      value: thetaRad,
      unit: "rad",
      min: 0,
      max: Math.PI,
      allowZero: true,
      allowNegative: false,
    },
  ];

  if (input.particleMassKg !== undefined) {
    checks.push({
      name: "particleMassKg",
      value: input.particleMassKg,
      unit: "kg",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  const validation = validateNumericInputs(checks);
  errors.push(...validation.errors);

  if (errors.length > 0) {
    return {
      ok: false,
      magneticForceNewtons: null,
      cyclotronRadiusMeters: null,
      cyclotronFrequencyHz: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const absQ = Math.abs(input.chargeCoulombs);
  const sinTheta = Math.sin(thetaRad);
  const magneticForceNewtons =
    absQ * input.speedMetersPerSec * input.magneticFieldTesla * sinTheta;

  let cyclotronRadiusMeters: number | null = null;
  let cyclotronFrequencyHz: number | null = null;

  if (
    input.particleMassKg !== undefined &&
    input.particleMassKg > 0 &&
    absQ > 0 &&
    input.magneticFieldTesla > 0
  ) {
    cyclotronFrequencyHz =
      (absQ * input.magneticFieldTesla) / (2 * Math.PI * input.particleMassKg);
    const perpendicularSpeed = input.speedMetersPerSec * sinTheta;
    if (perpendicularSpeed > 0) {
      cyclotronRadiusMeters =
        (input.particleMassKg * perpendicularSpeed) /
        (absQ * input.magneticFieldTesla);
    }
  }

  return {
    ok: true,
    magneticForceNewtons,
    cyclotronRadiusMeters,
    cyclotronFrequencyHz,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
