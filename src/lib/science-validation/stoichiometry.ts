import { validateNumericInputs } from "./validator";

export interface StoichiometryInput {
  reactantAMoles: number;
  reactantACoeff: number;
  reactantBMoles: number;
  reactantBCoeff: number;
  productCCoeff: number;
  productMolarMassGramsPerMol?: number;
}

export interface StoichiometryResult {
  ok: boolean;
  limitingReactant: "A" | "B" | "stoichiometric_exact" | null;
  productCMoles: number | null;
  productCMassGrams: number | null;
  remainingReactantAMoles: number | null;
  remainingReactantBMoles: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateTwoReactantStoichiometry(
  input: StoichiometryInput
): StoichiometryResult {
  const formula = "n_C = min(n_A / nu_A, n_B / nu_B) * nu_C; m_C = n_C * M_C";
  const reference = "IUPAC Stoichiometric Reaction Extent & Limiting Reagent Principle";
  const assumptions = [
    "Reaction goes to completion with 100% theoretical yield",
    "Stoichiometric coefficients nu_A, nu_B, nu_C are positive molar ratios from a balanced equation",
  ];

  const checks = [
    {
      name: "reactantAMoles",
      value: input.reactantAMoles,
      unit: "mol",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "reactantACoeff",
      value: input.reactantACoeff,
      unit: "mol",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "reactantBMoles",
      value: input.reactantBMoles,
      unit: "mol",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "reactantBCoeff",
      value: input.reactantBCoeff,
      unit: "mol",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "productCCoeff",
      value: input.productCCoeff,
      unit: "mol",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ];

  if (input.productMolarMassGramsPerMol !== undefined) {
    checks.push({
      name: "productMolarMassGramsPerMol",
      value: input.productMolarMassGramsPerMol,
      unit: "g/mol",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  const validation = validateNumericInputs(checks);
  if (!validation.valid) {
    return {
      ok: false,
      limitingReactant: null,
      productCMoles: null,
      productCMassGrams: null,
      remainingReactantAMoles: null,
      remainingReactantBMoles: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const extentA = input.reactantAMoles / input.reactantACoeff;
  const extentB = input.reactantBMoles / input.reactantBCoeff;
  const eps = 1e-12 * Math.max(1, extentA, extentB);

  let limitingReactant: "A" | "B" | "stoichiometric_exact";
  let extent: number;

  if (Math.abs(extentA - extentB) <= eps) {
    limitingReactant = "stoichiometric_exact";
    extent = Math.min(extentA, extentB);
  } else if (extentA < extentB) {
    limitingReactant = "A";
    extent = extentA;
  } else {
    limitingReactant = "B";
    extent = extentB;
  }

  const productCMoles = extent * input.productCCoeff;
  const remainingReactantAMoles = Math.max(0, input.reactantAMoles - extent * input.reactantACoeff);
  const remainingReactantBMoles = Math.max(0, input.reactantBMoles - extent * input.reactantBCoeff);
  const productCMassGrams =
    input.productMolarMassGramsPerMol !== undefined
      ? productCMoles * input.productMolarMassGramsPerMol
      : null;

  return {
    ok: true,
    limitingReactant,
    productCMoles,
    productCMassGrams,
    remainingReactantAMoles,
    remainingReactantBMoles,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
