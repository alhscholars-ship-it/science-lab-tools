import { validateNumericInputs } from "./validator";

export interface HendersonHasselbalchPhInput {
  pKa: number;
  conjugateBaseConcentration: number;
  weakAcidConcentration: number;
  concentrationUnit?: string;
}

export interface HendersonHasselbalchPhResult {
  ok: boolean;
  ph: number | null;
  baseToAcidRatio: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateHendersonHasselbalchPh(
  input: HendersonHasselbalchPhInput
): HendersonHasselbalchPhResult {
  const unit = input.concentrationUnit?.trim() || "mol/L";
  const formula = "pH = pK_a + log10([A^-] / [HA]); [A^-]/[HA] = 10^(pH - pK_a)";
  const reference =
    "Henderson-Hasselbalch Buffer Equilibrium Equation (IUPAC Analytical & Physical Chemistry)";
  const assumptions = [
    "Dilute aqueous buffer system with positive concentrations [A^-] > 0 and [HA] > 0 in matching units",
    "Neglects water autoionization and activity-coefficient deviations unless absorbed into pK_a",
  ];

  const validation = validateNumericInputs([
    {
      name: "pKa",
      value: input.pKa,
      unit: "pK_a",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "conjugateBaseConcentration",
      value: input.conjugateBaseConcentration,
      unit,
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "weakAcidConcentration",
      value: input.weakAcidConcentration,
      unit,
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      ph: null,
      baseToAcidRatio: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const baseToAcidRatio =
    input.conjugateBaseConcentration / input.weakAcidConcentration;
  const ph = input.pKa + Math.log10(baseToAcidRatio);

  return {
    ok: true,
    ph,
    baseToAcidRatio,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
