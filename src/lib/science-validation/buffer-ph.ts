import { validateNumericInputs } from "./validator";

export interface BufferPhInput {
  pKa: number;
  conjugateBaseMolarity: number;
  weakAcidMolarity: number;
}

export interface BufferPhResult {
  ok: boolean;
  pH: number | null;
  pOH: number | null;
  baseToAcidRatio: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateBufferPh(input: BufferPhInput): BufferPhResult {
  const formula = "pH = pKa + log10([A-] / [HA]); pOH = 14.00 - pH (at 25 C)";
  const reference = "Henderson-Hasselbalch Equation (IUPAC Analytical Chemistry)";
  const assumptions = [
    "Weak acid HA and conjugate base A- concentrations reflect equilibrium/effective molar ratios within buffer capacity",
    "pOH = 14 - pH assumes Kw = 1.0e-14 at 25 C (298.15 K)",
  ];

  const validation = validateNumericInputs([
    {
      name: "pKa",
      value: input.pKa,
      unit: "pKa",
      min: 0,
      max: 14,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "conjugateBaseMolarity",
      value: input.conjugateBaseMolarity,
      unit: "mol/L",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "weakAcidMolarity",
      value: input.weakAcidMolarity,
      unit: "mol/L",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      pH: null,
      pOH: null,
      baseToAcidRatio: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const baseToAcidRatio = input.conjugateBaseMolarity / input.weakAcidMolarity;
  const pH = input.pKa + Math.log10(baseToAcidRatio);
  const pOH = 14 - pH;

  return {
    ok: true,
    pH,
    pOH,
    baseToAcidRatio,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
