import { validateNumericInputs } from "./validator";

export interface BeerLambertInput {
  molarAbsorptivity: number;
  pathLengthCm: number;
  molarConcentration: number;
}

export interface BeerLambertResult {
  ok: boolean;
  absorbance: number | null;
  transmittanceFraction: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateBeerLambert(
  input: BeerLambertInput
): BeerLambertResult {
  const formula = "A = epsilon * l * c; T = 10^(-A)";
  const reference = "Beer-Lambert-Bouguer Law (IUPAC Analytical Spectrophotometry)";
  const assumptions = [
    "Dilute homogeneous solution with monochromatic radiation and negligible stray light",
    "Molar absorptivity epsilon in L/(mol*cm), optical path length l in cm, concentration c in mol/L",
  ];

  const validation = validateNumericInputs([
    {
      name: "molarAbsorptivity",
      value: input.molarAbsorptivity,
      unit: "L/(mol*cm)",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "pathLengthCm",
      value: input.pathLengthCm,
      unit: "cm",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "molarConcentration",
      value: input.molarConcentration,
      unit: "mol/L",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      absorbance: null,
      transmittanceFraction: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const absorbance =
    input.molarAbsorptivity * input.pathLengthCm * input.molarConcentration;
  const transmittanceFraction = Math.pow(10, -absorbance);

  return {
    ok: true,
    absorbance,
    transmittanceFraction,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
