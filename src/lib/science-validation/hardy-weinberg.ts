import { validateNumericInputs } from "./validator";

export interface HardyWeinbergInput {
  alleleFrequencyP: number;
  populationSize?: number;
}

export interface HardyWeinbergResult {
  ok: boolean;
  p: number | null;
  q: number | null;
  expectedHomozygousDominantFreq: number | null;
  expectedHeterozygousFreq: number | null;
  expectedHomozygousRecessiveFreq: number | null;
  expectedCounts: {
    homozygousDominant: number;
    heterozygous: number;
    homozygousRecessive: number;
  } | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateHardyWeinberg(
  input: HardyWeinbergInput
): HardyWeinbergResult {
  const formula =
    "p + q = 1; p^2 + 2*p*q + q^2 = 1 (expected counts = freq * N)";
  const reference = "Hardy-Weinberg Equilibrium Principle (Population Genetics)";
  const assumptions = [
    "Biallelic locus with dominant allele frequency p in [0, 1] and q = 1 - p",
    "Random mating, large population size, and absence of mutation, migration, or selection",
  ];

  const specs = [
    {
      name: "alleleFrequencyP",
      value: input.alleleFrequencyP,
      unit: "frequency",
      min: 0,
      max: 1,
      allowZero: true,
      allowNegative: false,
    },
    ...(input.populationSize !== undefined
      ? [
          {
            name: "populationSize",
            value: input.populationSize,
            unit: "individuals",
            min: 1,
            allowZero: false,
            allowNegative: false,
          },
        ]
      : []),
  ];

  const validation = validateNumericInputs(specs);
  const errors = [...validation.errors];
  if (
    input.populationSize !== undefined &&
    Number.isFinite(input.populationSize) &&
    !Number.isInteger(input.populationSize)
  ) {
    errors.push("populationSize must be an integer when provided.");
  }

  if (errors.length > 0) {
    return {
      ok: false,
      p: null,
      q: null,
      expectedHomozygousDominantFreq: null,
      expectedHeterozygousFreq: null,
      expectedHomozygousRecessiveFreq: null,
      expectedCounts: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const p = input.alleleFrequencyP;
  const q = 1 - p;
  const expectedHomozygousDominantFreq = p * p;
  const expectedHeterozygousFreq = 2 * p * q;
  const expectedHomozygousRecessiveFreq = q * q;

  const expectedCounts =
    input.populationSize !== undefined
      ? {
          homozygousDominant:
            expectedHomozygousDominantFreq * input.populationSize,
          heterozygous: expectedHeterozygousFreq * input.populationSize,
          homozygousRecessive:
            expectedHomozygousRecessiveFreq * input.populationSize,
        }
      : null;

  return {
    ok: true,
    p,
    q,
    expectedHomozygousDominantFreq,
    expectedHeterozygousFreq,
    expectedHomozygousRecessiveFreq,
    expectedCounts,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
