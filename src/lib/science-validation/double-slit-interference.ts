import { validateNumericInputs } from "./validator";

export interface DoubleSlitInterferenceInput {
  wavelengthMeters: number;
  slitSeparationMeters: number;
  screenDistanceMeters: number;
  fringeOrder?: number;
}

export interface DoubleSlitInterferenceResult {
  ok: boolean;
  fringeSpacingMeters: number | null;
  fringeOffsetMeters: number | null;
  fringeAngleRadians: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateDoubleSlitInterference(
  input: DoubleSlitInterferenceInput
): DoubleSlitInterferenceResult {
  const order = input.fringeOrder ?? 1;
  const formula =
    "delta_y = (lambda * L) / d; sin(theta_m) = (m * lambda) / d; y_m = L * tan(theta_m)";
  const reference =
    "Young's Double-Slit Interference & Diffraction Limit (Physical Optics)";
  const assumptions = [
    "Monochromatic coherent wave with wavelength lambda > 0 m, slit separation d > 0 m, and screen distance L > 0 m",
    "Non-negative integer fringe order m >= 0 with |m * lambda / d| <= 1 for real fringe angles",
  ];

  const validation = validateNumericInputs([
    {
      name: "wavelengthMeters",
      value: input.wavelengthMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "slitSeparationMeters",
      value: input.slitSeparationMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "screenDistanceMeters",
      value: input.screenDistanceMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "fringeOrder",
      value: order,
      unit: "m",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (Number.isFinite(order) && !Number.isInteger(order)) {
    errors.push("fringeOrder must be a non-negative integer.");
  }

  const sineRatio =
    Number.isFinite(input.wavelengthMeters) &&
    Number.isFinite(input.slitSeparationMeters) &&
    input.slitSeparationMeters > 0 &&
    Number.isFinite(order)
      ? (order * input.wavelengthMeters) / input.slitSeparationMeters
      : Number.NaN;

  if (Number.isFinite(sineRatio) && Math.abs(sineRatio) > 1) {
    errors.push(
      "Fringe order exceeds physical maximum: |m * lambda / d| must be <= 1."
    );
  }

  if (errors.length > 0) {
    return {
      ok: false,
      fringeSpacingMeters: null,
      fringeOffsetMeters: null,
      fringeAngleRadians: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const fringeSpacingMeters =
    (input.wavelengthMeters * input.screenDistanceMeters) /
    input.slitSeparationMeters;
  const fringeAngleRadians = Math.asin(sineRatio);
  const fringeOffsetMeters =
    input.screenDistanceMeters * Math.tan(fringeAngleRadians);

  return {
    ok: true,
    fringeSpacingMeters,
    fringeOffsetMeters,
    fringeAngleRadians,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
