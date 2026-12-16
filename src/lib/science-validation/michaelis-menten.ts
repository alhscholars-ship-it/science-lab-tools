import { validateNumericInputs } from "./validator";

export interface MichaelisMentenInput {
  vMax: number;
  michaelisConstantKm: number;
  substrateConcentration: number;
  rateUnit?: string;
  concentrationUnit?: string;
}

export interface MichaelisMentenResult {
  ok: boolean;
  reactionVelocity: number | null;
  fractionalSaturation: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateMichaelisMenten(
  input: MichaelisMentenInput
): MichaelisMentenResult {
  const rateUnit = input.rateUnit?.trim() || "umol/(min*mg)";
  const concUnit = input.concentrationUnit?.trim() || "mmol/L";
  const formula = "v = (V_max * [S]) / (K_m + [S]); theta = [S] / (K_m + [S])";
  const reference = "Michaelis-Menten Enzyme Kinetics (IUPAC Biochemistry)";
  const assumptions = [
    "Quasi-steady-state enzyme kinetics with Michaelis constant K_m > 0 and maximum velocity V_max > 0",
    "Non-negative substrate concentration [S] >= 0 with matching concentration units for [S] and K_m",
  ];

  const validation = validateNumericInputs([
    {
      name: "vMax",
      value: input.vMax,
      unit: rateUnit,
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "michaelisConstantKm",
      value: input.michaelisConstantKm,
      unit: concUnit,
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "substrateConcentration",
      value: input.substrateConcentration,
      unit: concUnit,
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      reactionVelocity: null,
      fractionalSaturation: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const denominator = input.michaelisConstantKm + input.substrateConcentration;
  const fractionalSaturation = input.substrateConcentration / denominator;
  const reactionVelocity = input.vMax * fractionalSaturation;

  return {
    ok: true,
    reactionVelocity,
    fractionalSaturation,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
