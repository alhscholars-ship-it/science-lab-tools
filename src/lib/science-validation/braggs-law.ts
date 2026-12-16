import { validateNumericInputs } from "./validator";
import { convertAngleToRadians, type AngleUnit } from "./units";

export interface BraggSpacingInput {
  diffractionOrder: number;
  wavelengthMeters: number;
  glancingAngle: number;
  angleUnit?: AngleUnit;
}

export interface BraggSpacingResult {
  ok: boolean;
  latticeSpacingMeters: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateBraggLatticeSpacing(
  input: BraggSpacingInput
): BraggSpacingResult {
  const angleUnit: AngleUnit = input.angleUnit ?? "deg";
  const formula = "d = (n * lambda) / (2 * sin(theta))";
  const reference = "Bragg's Law of X-Ray Diffraction (Crystallography)";
  const assumptions = [
    "Integer diffraction order n >= 1, wavelength lambda > 0 m, and glancing angle theta in (0, 90) degrees",
    "Constructive specular reflection from parallel crystal lattice planes separated by distance d",
  ];

  const angleConv = convertAngleToRadians(input.glancingAngle, angleUnit);
  const errors: string[] = [];
  if (!angleConv.ok && angleConv.error) {
    errors.push(angleConv.error);
  }

  const thetaRad = angleConv.valueRad ?? Number.NaN;
  const validation = validateNumericInputs([
    {
      name: "diffractionOrder",
      value: input.diffractionOrder,
      unit: "n",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "wavelengthMeters",
      value: input.wavelengthMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "glancingAngleRad",
      value: thetaRad,
      unit: "rad",
      min: 0,
      max: Math.PI / 2,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  errors.push(...validation.errors);
  if (
    Number.isFinite(input.diffractionOrder) &&
    !Number.isInteger(input.diffractionOrder)
  ) {
    errors.push("diffractionOrder must be an integer.");
  }
  if (
    Number.isFinite(thetaRad) &&
    (thetaRad <= 0 || thetaRad >= Math.PI / 2)
  ) {
    errors.push("glancingAngle must be strictly between 0 and 90 degrees (or 0 and pi/2 rad).");
  }

  if (errors.length > 0) {
    return {
      ok: false,
      latticeSpacingMeters: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const sinTheta = Math.sin(thetaRad);
  const latticeSpacingMeters =
    (input.diffractionOrder * input.wavelengthMeters) / (2 * sinTheta);

  return {
    ok: true,
    latticeSpacingMeters,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
