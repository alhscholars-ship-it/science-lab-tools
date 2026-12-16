import { validateNumericInputs } from "./validator";

const STANDARD_GRAVITY_M_S2 = 9.80665;

export interface TorricelliEffluxInput {
  fluidHeightMeters: number;
  gravityMPerSec2?: number;
}

export interface TorricelliEffluxResult {
  ok: boolean;
  effluxVelocityMetersPerSec: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export interface BernoulliTotalPressureInput {
  staticPressurePa: number;
  fluidDensityKgPerM3: number;
  flowVelocityMetersPerSec: number;
  elevationMeters: number;
  gravityMPerSec2?: number;
}

export interface BernoulliTotalPressureResult {
  ok: boolean;
  dynamicPressurePa: number | null;
  hydrostaticPressurePa: number | null;
  totalPressurePa: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateTorricelliEfflux(
  input: TorricelliEffluxInput
): TorricelliEffluxResult {
  const g = input.gravityMPerSec2 ?? STANDARD_GRAVITY_M_S2;
  const formula = "v = sqrt(2 * g * h)";
  const reference = "Torricelli's Law / Bernoulli Streamline Efflux (Fluid Mechanics)";
  const assumptions = [
    "Inviscid, incompressible, steady flow along a streamline from open surface to small orifice",
    "Height h >= 0 and gravitational acceleration g > 0",
  ];

  const validation = validateNumericInputs([
    {
      name: "fluidHeightMeters",
      value: input.fluidHeightMeters,
      unit: "m",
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

  if (!validation.valid) {
    return {
      ok: false,
      effluxVelocityMetersPerSec: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  return {
    ok: true,
    effluxVelocityMetersPerSec: Math.sqrt(2 * g * input.fluidHeightMeters),
    formula,
    reference,
    assumptions,
    errors: [],
  };
}

export function calculateBernoulliTotalPressure(
  input: BernoulliTotalPressureInput
): BernoulliTotalPressureResult {
  const g = input.gravityMPerSec2 ?? STANDARD_GRAVITY_M_S2;
  const formula = "P_total = P_static + 0.5 * rho * v^2 + rho * g * z";
  const reference = "Bernoulli's Equation for Incompressible Steady Flow";
  const assumptions = [
    "Steady, incompressible, non-viscous flow with constant density rho > 0 and gravity g > 0",
    "Elevation z measured relative to chosen horizontal datum",
  ];

  const validation = validateNumericInputs([
    {
      name: "staticPressurePa",
      value: input.staticPressurePa,
      unit: "Pa",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "fluidDensityKgPerM3",
      value: input.fluidDensityKgPerM3,
      unit: "kg/m^3",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "flowVelocityMetersPerSec",
      value: input.flowVelocityMetersPerSec,
      unit: "m/s",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "elevationMeters",
      value: input.elevationMeters,
      unit: "m",
      allowNegative: true,
      allowZero: true,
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

  if (!validation.valid) {
    return {
      ok: false,
      dynamicPressurePa: null,
      hydrostaticPressurePa: null,
      totalPressurePa: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const dynamicPressurePa =
    0.5 *
    input.fluidDensityKgPerM3 *
    input.flowVelocityMetersPerSec *
    input.flowVelocityMetersPerSec;
  const hydrostaticPressurePa =
    input.fluidDensityKgPerM3 * g * input.elevationMeters;
  const totalPressurePa =
    input.staticPressurePa + dynamicPressurePa + hydrostaticPressurePa;

  return {
    ok: true,
    dynamicPressurePa,
    hydrostaticPressurePa,
    totalPressurePa,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
