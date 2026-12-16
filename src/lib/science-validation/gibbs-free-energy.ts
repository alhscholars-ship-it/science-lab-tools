import { validateNumericInputs } from "./validator";

const MOLAR_GAS_CONSTANT_J_MOL_K = 8.314462618;

export type EntropyChangeUnit = "kJ/(mol*K)" | "J/(mol*K)";

export interface GibbsFreeEnergyInput {
  enthalpyChangeKjPerMol: number;
  entropyChange: number;
  entropyUnit?: EntropyChangeUnit;
  temperatureKelvin: number;
}

export interface GibbsFreeEnergyResult {
  ok: boolean;
  gibbsFreeEnergyKjPerMol: number | null;
  equilibriumConstant: number | null;
  spontaneity: "spontaneous" | "non-spontaneous" | "equilibrium" | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateGibbsFreeEnergy(
  input: GibbsFreeEnergyInput
): GibbsFreeEnergyResult {
  const entropyUnit: EntropyChangeUnit = input.entropyUnit ?? "kJ/(mol*K)";
  const formula =
    "delta_G = delta_H - T * delta_S; K = exp(-(delta_G * 1000) / (R * T))";
  const reference =
    "Gibbs Free Energy & Thermodynamic Equilibrium Constant (IUPAC Chemical Thermodynamics)";
  const assumptions = [
    "Isothermal process at absolute temperature T > 0 K with enthalpy change delta_H in kJ/mol",
    "When entropyUnit is 'J/(mol*K)', delta_S is divided by 1000 to match kJ/(mol*K); delta_G < 0 indicates forward spontaneity",
  ];

  const validation = validateNumericInputs([
    {
      name: "enthalpyChangeKjPerMol",
      value: input.enthalpyChangeKjPerMol,
      unit: "kJ/mol",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "entropyChange",
      value: input.entropyChange,
      unit: entropyUnit,
      allowNegative: true,
      allowZero: true,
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
      gibbsFreeEnergyKjPerMol: null,
      equilibriumConstant: null,
      spontaneity: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const deltaSKjPerMolK =
    entropyUnit === "J/(mol*K)"
      ? input.entropyChange / 1000
      : input.entropyChange;
  const gibbsFreeEnergyKjPerMol =
    input.enthalpyChangeKjPerMol - input.temperatureKelvin * deltaSKjPerMolK;

  const exponent =
    -(gibbsFreeEnergyKjPerMol * 1000) /
    (MOLAR_GAS_CONSTANT_J_MOL_K * input.temperatureKelvin);
  const equilibriumConstant = Number.isFinite(Math.exp(exponent))
    ? Math.exp(exponent)
    : null;

  const spontaneity: "spontaneous" | "non-spontaneous" | "equilibrium" =
    Math.abs(gibbsFreeEnergyKjPerMol) < 1e-12
      ? "equilibrium"
      : gibbsFreeEnergyKjPerMol < 0
        ? "spontaneous"
        : "non-spontaneous";

  return {
    ok: true,
    gibbsFreeEnergyKjPerMol,
    equilibriumConstant,
    spontaneity,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
