import { validateNumericInputs } from "./validator";

export interface DiffractionGratingInput {
  wavelengthMeters: number;
  gratingSpacingMeters?: number;
  linesPerMillimeter?: number;
  diffractionOrderM?: number;
  slitWidthMeters?: number;
}

export interface DiffractionGratingResult {
  ok: boolean;
  effectiveSpacingMeters: number | null;
  maxObservableOrderM: number | null;
  orderAngleRadians: number | null;
  orderAngleDegrees: number | null;
  angularDispersionRadPerMeter: number | null;
  firstSingleSlitMinimumDegrees: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateDiffractionGrating(
  input: DiffractionGratingInput
): DiffractionGratingResult {
  const orderM = input.diffractionOrderM ?? 1;
  const formula =
    "d * sin(theta_m) = m * lambda; m_max = floor(d / lambda); d(theta)/d(lambda) = m / (d * cos(theta_m)); a * sin(theta_1) = lambda";
  const reference =
    "Transmission/Reflection Diffraction Grating & Fraunhofer Single-Slit Diffraction (Physical Optics)";
  const assumptions = [
    "Normal incidence monochromatic plane wave of wavelength lambda > 0 m",
    "Provide either gratingSpacingMeters > 0 m or linesPerMillimeter > 0 lines/mm; integer order m >= 0",
  ];

  const checks: Parameters<typeof validateNumericInputs>[0] = [
    {
      name: "wavelengthMeters",
      value: input.wavelengthMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "diffractionOrderM",
      value: orderM,
      unit: "order",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ];

  if (input.gratingSpacingMeters !== undefined) {
    checks.push({
      name: "gratingSpacingMeters",
      value: input.gratingSpacingMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  if (input.linesPerMillimeter !== undefined) {
    checks.push({
      name: "linesPerMillimeter",
      value: input.linesPerMillimeter,
      unit: "lines/mm",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  if (input.slitWidthMeters !== undefined) {
    checks.push({
      name: "slitWidthMeters",
      value: input.slitWidthMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  const validation = validateNumericInputs(checks);
  const errors = [...validation.errors];

  if (!Number.isInteger(orderM)) {
    errors.push("diffractionOrderM must be a non-negative integer.");
  }

  if (
    input.gratingSpacingMeters === undefined &&
    input.linesPerMillimeter === undefined
  ) {
    errors.push(
      "Either gratingSpacingMeters or linesPerMillimeter must be provided."
    );
  }

  let effectiveSpacingMeters: number | null = null;
  if (
    input.gratingSpacingMeters !== undefined &&
    Number.isFinite(input.gratingSpacingMeters) &&
    input.gratingSpacingMeters > 0
  ) {
    effectiveSpacingMeters = input.gratingSpacingMeters;
  } else if (
    input.linesPerMillimeter !== undefined &&
    Number.isFinite(input.linesPerMillimeter) &&
    input.linesPerMillimeter > 0
  ) {
    effectiveSpacingMeters = 1e-3 / input.linesPerMillimeter;
  }

  if (
    effectiveSpacingMeters !== null &&
    Number.isFinite(input.wavelengthMeters) &&
    input.wavelengthMeters > 0
  ) {
    const sinTheta = (orderM * input.wavelengthMeters) / effectiveSpacingMeters;
    if (sinTheta > 1) {
      errors.push(
        `Diffraction order m=${orderM} is evanescent (m * lambda / d = ${sinTheta.toFixed(4)} > 1).`
      );
    }
  }

  if (errors.length > 0 || effectiveSpacingMeters === null) {
    return {
      ok: false,
      effectiveSpacingMeters: null,
      maxObservableOrderM: null,
      orderAngleRadians: null,
      orderAngleDegrees: null,
      angularDispersionRadPerMeter: null,
      firstSingleSlitMinimumDegrees: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const maxObservableOrderM = Math.floor(
    effectiveSpacingMeters / input.wavelengthMeters
  );
  const sinTheta = (orderM * input.wavelengthMeters) / effectiveSpacingMeters;
  const orderAngleRadians = Math.asin(sinTheta);
  const orderAngleDegrees = (orderAngleRadians * 180) / Math.PI;
  const cosTheta = Math.cos(orderAngleRadians);
  const angularDispersionRadPerMeter =
    cosTheta > 0 ? orderM / (effectiveSpacingMeters * cosTheta) : null;

  let firstSingleSlitMinimumDegrees: number | null = null;
  if (
    input.slitWidthMeters !== undefined &&
    input.wavelengthMeters <= input.slitWidthMeters
  ) {
    firstSingleSlitMinimumDegrees =
      (Math.asin(input.wavelengthMeters / input.slitWidthMeters) * 180) /
      Math.PI;
  }

  return {
    ok: true,
    effectiveSpacingMeters,
    maxObservableOrderM,
    orderAngleRadians,
    orderAngleDegrees,
    angularDispersionRadPerMeter,
    firstSingleSlitMinimumDegrees,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
