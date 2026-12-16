import { validateNumericInputs } from "./validator";

const GAS_CONSTANT_J_MOL_K = 8.314462618;
const GAS_CONSTANT_BAR_L_MOL_K = 0.08314462618;

export interface StoichiometricSpeciesTerm {
  concentrationOrActivity: number;
  stoichiometricCoefficient: number;
}

export interface ChemicalEquilibriumInput {
  equilibriumConstantK: number;
  temperatureK: number;
  reactants: StoichiometricSpeciesTerm[];
  products: StoichiometricSpeciesTerm[];
  deltaGasMoles?: number;
}

export interface ChemicalEquilibriumResult {
  ok: boolean;
  reactionQuotientQ: number | null;
  quotientToEquilibriumRatio: number | null;
  spontaneousDirection: "forward" | "equilibrium" | "reverse" | null;
  standardGibbsEnergyJPerMol: number | null;
  instantaneousGibbsEnergyJPerMol: number | null;
  convertedKpFromKc: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateChemicalEquilibrium(
  input: ChemicalEquilibriumInput
): ChemicalEquilibriumResult {
  const formula =
    "Q = prod(a_prod^nu) / prod(a_react^mu); delta_G_0 = -R * T * ln(K); delta_G = R * T * ln(Q / K); K_p = K_c * (R_bar * T)^delta_n";
  const reference =
    "Law of Mass Action, Reaction Quotient & Gibbs Free Energy of Reaction (IUPAC Chemical Thermodynamics)";
  const assumptions = [
    "Ideal dilute solutions or ideal gases with positive activities/concentrations > 0 and stoichiometric coefficients > 0",
    "Equilibrium constant K > 0 at absolute temperature T > 0 K; K_p conversion uses 1 bar standard state (R = 0.08314462618 L*bar/(mol*K))",
  ];

  const checks: Parameters<typeof validateNumericInputs>[0] = [
    {
      name: "equilibriumConstantK",
      value: input.equilibriumConstantK,
      unit: "dimensionless",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "temperatureK",
      value: input.temperatureK,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ];

  if (input.deltaGasMoles !== undefined) {
    checks.push({
      name: "deltaGasMoles",
      value: input.deltaGasMoles,
      unit: "mol",
      allowNegative: true,
      allowZero: true,
    });
  }

  const validation = validateNumericInputs(checks);
  const errors = [...validation.errors];

  if (!Array.isArray(input.reactants) || input.reactants.length === 0) {
    errors.push("At least one reactant term is required.");
  }
  if (!Array.isArray(input.products) || input.products.length === 0) {
    errors.push("At least one product term is required.");
  }

  const validateTerms = (
    terms: StoichiometricSpeciesTerm[],
    label: string
  ) => {
    terms.forEach((term, idx) => {
      if (
        !Number.isFinite(term.concentrationOrActivity) ||
        term.concentrationOrActivity <= 0
      ) {
        errors.push(
          `${label}[${idx}].concentrationOrActivity must be a finite number > 0.`
        );
      }
      if (
        !Number.isFinite(term.stoichiometricCoefficient) ||
        term.stoichiometricCoefficient <= 0
      ) {
        errors.push(
          `${label}[${idx}].stoichiometricCoefficient must be a finite number > 0.`
        );
      }
    });
  };

  if (Array.isArray(input.reactants)) {
    validateTerms(input.reactants, "reactants");
  }
  if (Array.isArray(input.products)) {
    validateTerms(input.products, "products");
  }

  if (errors.length > 0) {
    return {
      ok: false,
      reactionQuotientQ: null,
      quotientToEquilibriumRatio: null,
      spontaneousDirection: null,
      standardGibbsEnergyJPerMol: null,
      instantaneousGibbsEnergyJPerMol: null,
      convertedKpFromKc: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const numerator = input.products.reduce(
    (acc, item) =>
      acc *
      Math.pow(item.concentrationOrActivity, item.stoichiometricCoefficient),
    1
  );
  const denominator = input.reactants.reduce(
    (acc, item) =>
      acc *
      Math.pow(item.concentrationOrActivity, item.stoichiometricCoefficient),
    1
  );

  const reactionQuotientQ = numerator / denominator;
  const quotientToEquilibriumRatio =
    reactionQuotientQ / input.equilibriumConstantK;

  let spontaneousDirection: "forward" | "equilibrium" | "reverse";
  if (Math.abs(quotientToEquilibriumRatio - 1) < 1e-12) {
    spontaneousDirection = "equilibrium";
  } else if (quotientToEquilibriumRatio < 1) {
    spontaneousDirection = "forward";
  } else {
    spontaneousDirection = "reverse";
  }

  const standardGibbsEnergyJPerMol =
    -GAS_CONSTANT_J_MOL_K *
    input.temperatureK *
    Math.log(input.equilibriumConstantK);
  const instantaneousGibbsEnergyJPerMol =
    GAS_CONSTANT_J_MOL_K *
    input.temperatureK *
    Math.log(quotientToEquilibriumRatio);

  const convertedKpFromKc =
    input.deltaGasMoles !== undefined
      ? input.equilibriumConstantK *
        Math.pow(
          GAS_CONSTANT_BAR_L_MOL_K * input.temperatureK,
          input.deltaGasMoles
        )
      : null;

  return {
    ok: true,
    reactionQuotientQ,
    quotientToEquilibriumRatio,
    spontaneousDirection,
    standardGibbsEnergyJPerMol,
    instantaneousGibbsEnergyJPerMol,
    convertedKpFromKc,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
