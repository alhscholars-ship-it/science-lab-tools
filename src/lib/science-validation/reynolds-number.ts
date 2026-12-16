import { validateNumericInputs } from "./validator";

export type FlowRegime = "laminar" | "transitional" | "turbulent";

export interface ReynoldsNumberInput {
  fluidDensityKgPerM3: number;
  flowVelocityMetersPerSec: number;
  characteristicLengthMeters: number;
  dynamicViscosityPaSec: number;
}

export interface ReynoldsNumberResult {
  ok: boolean;
  reynoldsNumber: number | null;
  flowRegime: FlowRegime | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateReynoldsNumber(
  input: ReynoldsNumberInput
): ReynoldsNumberResult {
  const formula = "Re = (rho * v * L) / mu";
  const reference = "Reynolds Number & Internal Pipe Flow Regime Thresholds (Fluid Mechanics)";
  const assumptions = [
    "Newtonian incompressible fluid with constant density rho, velocity v, characteristic length L, and dynamic viscosity mu",
    "Standard circular-pipe transition thresholds: Re < 2300 laminar, 2300 <= Re <= 4000 transitional, Re > 4000 turbulent",
  ];

  const validation = validateNumericInputs([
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
      name: "characteristicLengthMeters",
      value: input.characteristicLengthMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "dynamicViscosityPaSec",
      value: input.dynamicViscosityPaSec,
      unit: "Pa*s",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      reynoldsNumber: null,
      flowRegime: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const reynoldsNumber =
    (input.fluidDensityKgPerM3 *
      input.flowVelocityMetersPerSec *
      input.characteristicLengthMeters) /
    input.dynamicViscosityPaSec;

  let flowRegime: FlowRegime;
  if (reynoldsNumber < 2300) {
    flowRegime = "laminar";
  } else if (reynoldsNumber <= 4000) {
    flowRegime = "transitional";
  } else {
    flowRegime = "turbulent";
  }

  return {
    ok: true,
    reynoldsNumber,
    flowRegime,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
