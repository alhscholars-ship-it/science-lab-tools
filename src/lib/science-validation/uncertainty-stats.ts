import { validateNumericInputs } from "./validator";

export interface SampleUncertaintyResult {
  ok: boolean;
  count: number;
  mean: number | null;
  sampleStdDev: number | null;
  standardErrorOfMean: number | null;
  relativeUncertaintyPercent: number | null;
  formulaMean: string;
  formulaSem: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateSampleUncertainty(
  samples: number[]
): SampleUncertaintyResult {
  if (!Array.isArray(samples) || samples.length < 2) {
    return {
      ok: false,
      count: Array.isArray(samples) ? samples.length : 0,
      mean: null,
      sampleStdDev: null,
      standardErrorOfMean: null,
      relativeUncertaintyPercent: null,
      formulaMean: "x_bar = (1/n) * sum(x_i)",
      formulaSem: "SEM = s / sqrt(n), s = sqrt(sum((x_i - x_bar)^2) / (n - 1))",
      reference: "JCGM 100:2008 (GUM) — Type A Evaluation of Uncertainty",
      assumptions: [
        "At least 2 independent repeated measurements (n >= 2)",
        "Sample variance uses Bessel's correction (n - 1)",
      ],
      errors: ["At least 2 numeric measurements are required."],
    };
  }

  const validation = validateNumericInputs(
    samples.map((value, idx) => ({
      name: `sample_${idx + 1}`,
      value,
      unit: "measured_unit",
      allowNegative: true,
      allowZero: true,
    }))
  );

  if (!validation.valid) {
    return {
      ok: false,
      count: samples.length,
      mean: null,
      sampleStdDev: null,
      standardErrorOfMean: null,
      relativeUncertaintyPercent: null,
      formulaMean: "x_bar = (1/n) * sum(x_i)",
      formulaSem: "SEM = s / sqrt(n), s = sqrt(sum((x_i - x_bar)^2) / (n - 1))",
      reference: "JCGM 100:2008 (GUM) — Type A Evaluation of Uncertainty",
      assumptions: [
        "At least 2 independent repeated measurements (n >= 2)",
        "Sample variance uses Bessel's correction (n - 1)",
      ],
      errors: validation.errors,
    };
  }

  const n = samples.length;
  const mean = samples.reduce((acc, v) => acc + v, 0) / n;
  const squaredDiffSum = samples.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const sampleStdDev = Math.sqrt(squaredDiffSum / (n - 1));
  const standardErrorOfMean = sampleStdDev / Math.sqrt(n);
  const relativeUncertaintyPercent =
    mean !== 0 ? Math.abs((standardErrorOfMean / mean) * 100) : null;

  const finite =
    Number.isFinite(mean) &&
    Number.isFinite(sampleStdDev) &&
    Number.isFinite(standardErrorOfMean) &&
    (relativeUncertaintyPercent === null ||
      Number.isFinite(relativeUncertaintyPercent));

  return {
    ok: finite,
    count: n,
    mean: finite ? mean : null,
    sampleStdDev: finite ? sampleStdDev : null,
    standardErrorOfMean: finite ? standardErrorOfMean : null,
    relativeUncertaintyPercent: finite ? relativeUncertaintyPercent : null,
    formulaMean: "x_bar = (1/n) * sum(x_i)",
    formulaSem: "SEM = s / sqrt(n), s = sqrt(sum((x_i - x_bar)^2) / (n - 1))",
    reference: "JCGM 100:2008 (GUM) — Type A Evaluation of Uncertainty",
    assumptions: [
      "At least 2 independent repeated measurements (n >= 2)",
      "Sample variance uses Bessel's correction (n - 1)",
    ],
    errors: finite ? [] : ["Computed statistical values are non-finite."],
  };
}
