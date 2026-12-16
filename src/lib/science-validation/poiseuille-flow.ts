import { validateNumericInputs } from "./validator";

export interface PoiseuilleFlowInput {
  innerRadiusMeters: number;
  pipeLengthMeters: number;
  dynamicViscosityPaS: number;
  pressureDropPa: number;
}

export interface PoiseuilleFlowResult {
  ok: boolean;
  volumetricFlowRateM3PerSec: number | null;
  hydraulicResistancePaSM3: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculatePoiseuilleFlow(
  input: PoiseuilleFlowInput
): PoiseuilleFlowResult {
  const formula =
    "Q = (pi * r^4 * delta_P) / (8 * mu * L); R_h = (8 * mu * L) / (pi * r^4)";
  const reference =
    "Hagen-Poiseuille Equation for Laminar Pipe Flow (Fluid Mechanics)";
  const assumptions = [
    "Steady, fully developed, incompressible, laminar Newtonian flow in a rigid horizontal cylindrical tube",
    "Inner radius r > 0 m, length L > 0 m, dynamic viscosity mu > 0 Pa*s, and pressure drop delta_P >= 0 Pa",
  ];

  const validation = validateNumericInputs([
    {
      name: "innerRadiusMeters",
      value: input.innerRadiusMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "pipeLengthMeters",
      value: input.pipeLengthMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "dynamicViscosityPaS",
      value: input.dynamicViscosityPaS,
      unit: "Pa*s",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "pressureDropPa",
      value: input.pressureDropPa,
      unit: "Pa",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      volumetricFlowRateM3PerSec: null,
      hydraulicResistancePaSM3: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const r4 = Math.pow(input.innerRadiusMeters, 4);
  const hydraulicResistancePaSM3 =
    (8 * input.dynamicViscosityPaS * input.pipeLengthMeters) / (Math.PI * r4);
  const volumetricFlowRateM3PerSec =
    input.pressureDropPa / hydraulicResistancePaSM3;

  return {
    ok: true,
    volumetricFlowRateM3PerSec,
    hydraulicResistancePaSM3,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
