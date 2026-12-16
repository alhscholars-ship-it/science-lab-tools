import { validateNumericInputs } from "./validator";

const VACUUM_PERMEABILITY_T_M_A = 4 * Math.PI * 1e-7;

export interface StraightWireFieldInput {
  currentAmperes: number;
  radialDistanceMeters: number;
}

export interface StraightWireFieldResult {
  ok: boolean;
  magneticFieldTesla: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export interface CircularCoilFieldInput {
  currentAmperes: number;
  coilRadiusMeters: number;
  turnsCount?: number;
}

export interface CircularCoilFieldResult {
  ok: boolean;
  centerMagneticFieldTesla: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateStraightWireMagneticField(
  input: StraightWireFieldInput
): StraightWireFieldResult {
  const formula =
    "B = (mu_0 * |I|) / (2 * pi * r); mu_0 = 4*pi*1e-7 T*m/A";
  const reference =
    "Biot-Savart / Ampere Law for an Infinitely Long Straight Conductor (Magnetostatics)";
  const assumptions = [
    "Steady current I in a long straight filamentary conductor in vacuum/non-magnetic medium",
    "Radial distance r > 0 m and mu_0 = 4*pi*1e-7 T*m/A",
  ];

  const validation = validateNumericInputs([
    {
      name: "currentAmperes",
      value: input.currentAmperes,
      unit: "A",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "radialDistanceMeters",
      value: input.radialDistanceMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      magneticFieldTesla: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const magneticFieldTesla =
    (VACUUM_PERMEABILITY_T_M_A * Math.abs(input.currentAmperes)) /
    (2 * Math.PI * input.radialDistanceMeters);

  return {
    ok: true,
    magneticFieldTesla,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}

export function calculateCircularCoilCenterField(
  input: CircularCoilFieldInput
): CircularCoilFieldResult {
  const turns = input.turnsCount ?? 1;
  const formula =
    "B_center = (mu_0 * N * |I|) / (2 * R); mu_0 = 4*pi*1e-7 T*m/A";
  const reference =
    "Biot-Savart Law at the Center of a Circular Current Loop / Coil (Magnetostatics)";
  const assumptions = [
    "Tightly wound circular loop of radius R > 0 m with integer turns N >= 1 carrying steady current I",
    "Evaluated at the geometric center of the loop in vacuum/non-magnetic medium",
  ];

  const validation = validateNumericInputs([
    {
      name: "currentAmperes",
      value: input.currentAmperes,
      unit: "A",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "coilRadiusMeters",
      value: input.coilRadiusMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "turnsCount",
      value: turns,
      unit: "turns",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (Number.isFinite(turns) && !Number.isInteger(turns)) {
    errors.push("turnsCount must be a positive integer.");
  }

  if (errors.length > 0) {
    return {
      ok: false,
      centerMagneticFieldTesla: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const centerMagneticFieldTesla =
    (VACUUM_PERMEABILITY_T_M_A * turns * Math.abs(input.currentAmperes)) /
    (2 * input.coilRadiusMeters);

  return {
    ok: true,
    centerMagneticFieldTesla,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
