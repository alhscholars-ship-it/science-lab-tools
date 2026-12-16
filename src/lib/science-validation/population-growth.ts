import { validateNumericInputs } from "./validator";

export interface PopulationGrowthResult {
  ok: boolean;
  exponentialPopulation: number | null;
  logisticPopulation: number | null;
  formulaExponential: string;
  formulaLogistic: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculatePopulationGrowth(params: {
  initialPopulation: number;
  growthRatePerTime: number;
  carryingCapacity: number;
  timeUnits: number;
}): PopulationGrowthResult {
  const validation = validateNumericInputs([
    {
      name: "initialPopulation",
      value: params.initialPopulation,
      unit: "individuals",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "growthRatePerTime",
      value: params.growthRatePerTime,
      unit: "1/time",
      allowNegative: true,
    },
    {
      name: "carryingCapacity",
      value: params.carryingCapacity,
      unit: "individuals",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "timeUnits",
      value: params.timeUnits,
      unit: "time",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (
    Number.isFinite(params.initialPopulation) &&
    Number.isFinite(params.carryingCapacity) &&
    params.initialPopulation > params.carryingCapacity
  ) {
    errors.push(
      "initialPopulation exceeds carryingCapacity for standard logistic growth model."
    );
  }

  if (!validation.valid || errors.length > 0) {
    return {
      ok: false,
      exponentialPopulation: null,
      logisticPopulation: null,
      formulaExponential: "N(t) = N0 * e^(r * t)",
      formulaLogistic: "N(t) = K / (1 + ((K - N0) / N0) * e^(-r * t))",
      reference: "Verhulst Logistic Growth & Malthusian Population Model",
      assumptions: [
        "Continuous time and homogeneous population",
        "Constant carrying capacity K over time window",
      ],
      errors,
    };
  }

  const n0 = params.initialPopulation;
  const r = params.growthRatePerTime;
  const k = params.carryingCapacity;
  const t = params.timeUnits;

  const exponentialPopulation = n0 * Math.exp(r * t);
  const logisticPopulation =
    k / (1 + ((k - n0) / n0) * Math.exp(-r * t));

  const finite =
    Number.isFinite(exponentialPopulation) &&
    Number.isFinite(logisticPopulation);

  return {
    ok: finite,
    exponentialPopulation: finite ? exponentialPopulation : null,
    logisticPopulation: finite ? logisticPopulation : null,
    formulaExponential: "N(t) = N0 * e^(r * t)",
    formulaLogistic: "N(t) = K / (1 + ((K - N0) / N0) * e^(-r * t))",
    reference: "Verhulst Logistic Growth & Malthusian Population Model",
    assumptions: [
      "Continuous time and homogeneous population",
      "Constant carrying capacity K over time window",
    ],
    errors: finite ? [] : ["Computed population values are non-finite."],
  };
}
