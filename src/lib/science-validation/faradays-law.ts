import { validateNumericInputs } from "./validator";
import { convertAngleToRadians, type AngleUnit } from "./units";

export interface FaradayFluxInput {
  magneticFieldTesla: number;
  areaSquareMeters: number;
  angleFromNormal?: number;
  angleUnit?: AngleUnit;
}

export interface FaradayFluxResult {
  ok: boolean;
  magneticFluxWeber: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export interface InducedEmfInput {
  coilTurns: number;
  deltaFluxWeber: number;
  deltaTimeSeconds: number;
}

export interface InducedEmfResult {
  ok: boolean;
  inducedEmfVolts: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateMagneticFlux(
  input: FaradayFluxInput
): FaradayFluxResult {
  const angleUnit: AngleUnit = input.angleUnit ?? "deg";
  const angleRaw = input.angleFromNormal ?? 0;
  const formula = "Phi_B = B * A * cos(theta)";
  const reference = "Magnetic Flux Definition (Electromagnetism / SI Weber)";
  const assumptions = [
    "Uniform magnetic flux density B across planar loop area A",
    "Angle theta measured between magnetic field vector and surface normal",
  ];

  const angleConv = convertAngleToRadians(angleRaw, angleUnit);
  const errors: string[] = [];
  if (!angleConv.ok && angleConv.error) {
    errors.push(angleConv.error);
  }

  const thetaRad = angleConv.valueRad ?? Number.NaN;
  const validation = validateNumericInputs([
    {
      name: "magneticFieldTesla",
      value: input.magneticFieldTesla,
      unit: "T",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "areaSquareMeters",
      value: input.areaSquareMeters,
      unit: "m^2",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "angleFromNormalRad",
      value: thetaRad,
      unit: "rad",
      allowNegative: true,
      allowZero: true,
    },
  ]);

  errors.push(...validation.errors);
  if (errors.length > 0) {
    return {
      ok: false,
      magneticFluxWeber: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const magneticFluxWeber =
    input.magneticFieldTesla * input.areaSquareMeters * Math.cos(thetaRad);

  return {
    ok: true,
    magneticFluxWeber,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}

export function calculateInducedEmfMagnitude(
  input: InducedEmfInput
): InducedEmfResult {
  const formula = "|EMF| = N * |Delta Phi_B| / Delta t";
  const reference = "Faraday's Law of Electromagnetic Induction";
  const assumptions = [
    "N is a positive integer number of turns in a closed coil",
    "Elapsed time interval Delta t > 0",
  ];

  const validation = validateNumericInputs([
    {
      name: "coilTurns",
      value: input.coilTurns,
      unit: "turns",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "deltaFluxWeber",
      value: input.deltaFluxWeber,
      unit: "Wb",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "deltaTimeSeconds",
      value: input.deltaTimeSeconds,
      unit: "s",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (Number.isFinite(input.coilTurns) && !Number.isInteger(input.coilTurns)) {
    errors.push("coilTurns must be an integer.");
  }

  if (errors.length > 0) {
    return {
      ok: false,
      inducedEmfVolts: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const inducedEmfVolts =
    (input.coilTurns * Math.abs(input.deltaFluxWeber)) / input.deltaTimeSeconds;

  return {
    ok: true,
    inducedEmfVolts,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
