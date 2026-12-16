import { validateNumericInputs } from "./validator";

const STANDARD_GRAVITY_M_S2 = 9.80665;

export interface BuoyancyArchimedesInput {
  fluidDensityKgPerM3: number;
  submergedVolumeCubicMeters: number;
  gravityMetersPerSec2?: number;
  objectMassKg?: number;
  totalObjectVolumeCubicMeters?: number;
}

export interface BuoyancyArchimedesResult {
  ok: boolean;
  buoyantForceNewtons: number | null;
  apparentWeightNewtons: number | null;
  objectDensityKgPerM3: number | null;
  equilibriumSubmergedFraction: number | null;
  buoyancyState: "floats" | "neutrally-buoyant" | "sinks" | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateBuoyancyArchimedes(
  input: BuoyancyArchimedesInput
): BuoyancyArchimedesResult {
  const g = input.gravityMetersPerSec2 ?? STANDARD_GRAVITY_M_S2;
  const formula =
    "F_b = rho_fluid * V_sub * g; W_app = max(0, m_obj * g - F_b); f_sub = rho_obj / rho_fluid";
  const reference =
    "Archimedes' Principle of Hydrostatic Buoyancy (Fluid Statics)";
  const assumptions = [
    "Incompressible fluid of uniform density rho_fluid > 0 kg/m^3 in uniform gravity g > 0 m/s^2",
    "Submerged displaced volume V_sub >= 0 m^3; floating equilibrium fraction applies when objectMassKg and totalObjectVolumeCubicMeters > 0 are provided",
  ];

  const checks = [
    {
      name: "fluidDensityKgPerM3",
      value: input.fluidDensityKgPerM3,
      unit: "kg/m^3",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "submergedVolumeCubicMeters",
      value: input.submergedVolumeCubicMeters,
      unit: "m^3",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "gravityMetersPerSec2",
      value: g,
      unit: "m/s^2",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ];

  if (input.objectMassKg !== undefined) {
    checks.push({
      name: "objectMassKg",
      value: input.objectMassKg,
      unit: "kg",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  if (input.totalObjectVolumeCubicMeters !== undefined) {
    checks.push({
      name: "totalObjectVolumeCubicMeters",
      value: input.totalObjectVolumeCubicMeters,
      unit: "m^3",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  const validation = validateNumericInputs(checks);
  const errors = [...validation.errors];

  if (
    input.totalObjectVolumeCubicMeters !== undefined &&
    Number.isFinite(input.totalObjectVolumeCubicMeters) &&
    Number.isFinite(input.submergedVolumeCubicMeters) &&
    input.submergedVolumeCubicMeters > input.totalObjectVolumeCubicMeters
  ) {
    errors.push(
      "submergedVolumeCubicMeters cannot exceed totalObjectVolumeCubicMeters."
    );
  }

  if (errors.length > 0) {
    return {
      ok: false,
      buoyantForceNewtons: null,
      apparentWeightNewtons: null,
      objectDensityKgPerM3: null,
      equilibriumSubmergedFraction: null,
      buoyancyState: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const buoyantForceNewtons =
    input.fluidDensityKgPerM3 * input.submergedVolumeCubicMeters * g;

  const apparentWeightNewtons =
    input.objectMassKg !== undefined
      ? Math.max(0, input.objectMassKg * g - buoyantForceNewtons)
      : null;

  let objectDensityKgPerM3: number | null = null;
  let equilibriumSubmergedFraction: number | null = null;
  let buoyancyState: "floats" | "neutrally-buoyant" | "sinks" | null = null;

  if (
    input.objectMassKg !== undefined &&
    input.totalObjectVolumeCubicMeters !== undefined
  ) {
    objectDensityKgPerM3 =
      input.objectMassKg / input.totalObjectVolumeCubicMeters;
    const densityRatio = objectDensityKgPerM3 / input.fluidDensityKgPerM3;
    equilibriumSubmergedFraction = Math.min(1, densityRatio);
    if (Math.abs(densityRatio - 1) < 1e-12) {
      buoyancyState = "neutrally-buoyant";
    } else if (densityRatio < 1) {
      buoyancyState = "floats";
    } else {
      buoyancyState = "sinks";
    }
  }

  return {
    ok: true,
    buoyantForceNewtons,
    apparentWeightNewtons,
    objectDensityKgPerM3,
    equilibriumSubmergedFraction,
    buoyancyState,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
