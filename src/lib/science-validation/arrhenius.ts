import { validateNumericInputs } from "./validator";

const MOLAR_GAS_CONSTANT_J_MOL_K = 8.314462618;

export interface ArrheniusInput {
  preExponentialFactor: number;
  activationEnergyJoulesPerMol: number;
  temperatureKelvin: number;
}

export interface ArrheniusResult {
  ok: boolean;
  rateConstant: number | null;
  exponentTerm: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateArrheniusRate(input: ArrheniusInput): ArrheniusResult {
  const formula = "k = A * exp(-E_a / (R * T))";
  const reference = "Arrhenius Equation (IUPAC Chemical Kinetics & Thermochemistry)";
  const assumptions = [
    "Pre-exponential factor A > 0 and activation energy E_a >= 0 in J/mol",
    "Absolute temperature T > 0 K with molar gas constant R = 8.314462618 J/(mol*K)",
  ];

  const validation = validateNumericInputs([
    {
      name: "preExponentialFactor",
      value: input.preExponentialFactor,
      unit: "units^-1",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "activationEnergyJoulesPerMol",
      value: input.activationEnergyJoulesPerMol,
      unit: "J/mol",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "temperatureKelvin",
      value: input.temperatureKelvin,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      rateConstant: null,
      exponentTerm: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const exponentTerm =
    -input.activationEnergyJoulesPerMol /
    (MOLAR_GAS_CONSTANT_J_MOL_K * input.temperatureKelvin);
  const rateConstant = input.preExponentialFactor * Math.exp(exponentTerm);

  return {
    ok: true,
    rateConstant,
    exponentTerm,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
