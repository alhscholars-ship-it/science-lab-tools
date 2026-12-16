import { validateNumericInputs } from "./validator";

export interface CalorimetryHeatInput {
  massKg: number;
  specificHeatJPerKgK: number;
  initialTemperatureK: number;
  finalTemperatureK: number;
  latentHeatJPerKg?: number;
}

export interface CalorimetryHeatResult {
  ok: boolean;
  deltaTemperatureK: number | null;
  sensibleHeatJoules: number | null;
  latentHeatJoules: number | null;
  totalHeatJoules: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export interface ThermalEquilibriumInput {
  mass1Kg: number;
  specificHeat1JPerKgK: number;
  initialTemp1K: number;
  mass2Kg: number;
  specificHeat2JPerKgK: number;
  initialTemp2K: number;
}

export interface ThermalEquilibriumResult {
  ok: boolean;
  equilibriumTemperatureK: number | null;
  heatTransferredJoules: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateCalorimetryHeat(
  input: CalorimetryHeatInput
): CalorimetryHeatResult {
  const formula =
    "q_sensible = m * c * (T_f - T_i); q_latent = m * L; q_total = q_sensible + q_latent";
  const reference =
    "Constant-Pressure Sensible & Latent Heat Calorimetry (Thermochemistry)";
  const assumptions = [
    "Mass m > 0 kg, constant specific heat c > 0 J/(kg*K), and absolute temperatures T_i > 0 K, T_f > 0 K",
    "Optional latent heat L >= 0 J/kg adds m * L (use negative L via sign or cooling phase-change magnitude as needed)",
  ];

  const checks = [
    {
      name: "massKg",
      value: input.massKg,
      unit: "kg",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "specificHeatJPerKgK",
      value: input.specificHeatJPerKgK,
      unit: "J/(kg*K)",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "initialTemperatureK",
      value: input.initialTemperatureK,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "finalTemperatureK",
      value: input.finalTemperatureK,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ];

  if (input.latentHeatJPerKg !== undefined) {
    checks.push({
      name: "latentHeatJPerKg",
      value: input.latentHeatJPerKg,
      unit: "J/kg",
      min: 0,
      allowZero: true,
      allowNegative: false,
    });
  }

  const validation = validateNumericInputs(checks);
  if (!validation.valid) {
    return {
      ok: false,
      deltaTemperatureK: null,
      sensibleHeatJoules: null,
      latentHeatJoules: null,
      totalHeatJoules: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const deltaTemperatureK =
    input.finalTemperatureK - input.initialTemperatureK;
  const sensibleHeatJoules =
    input.massKg * input.specificHeatJPerKgK * deltaTemperatureK;
  const latentHeatJoules =
    input.latentHeatJPerKg !== undefined
      ? input.massKg * input.latentHeatJPerKg
      : 0;
  const totalHeatJoules = sensibleHeatJoules + latentHeatJoules;

  return {
    ok: true,
    deltaTemperatureK,
    sensibleHeatJoules,
    latentHeatJoules,
    totalHeatJoules,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}

export function calculateThermalEquilibrium(
  input: ThermalEquilibriumInput
): ThermalEquilibriumResult {
  const formula =
    "T_eq = (m_1 * c_1 * T_1 + m_2 * c_2 * T_2) / (m_1 * c_1 + m_2 * c_2)";
  const reference =
    "Adiabatic Two-Body Calorimetric Thermal Equilibrium (Thermodynamics)";
  const assumptions = [
    "Isolated calorimeter (q_1 + q_2 = 0) with no phase transitions and constant specific heats",
    "All masses m_1, m_2 > 0 kg, specific heats c_1, c_2 > 0 J/(kg*K), and initial temperatures T_1, T_2 > 0 K",
  ];

  const validation = validateNumericInputs([
    {
      name: "mass1Kg",
      value: input.mass1Kg,
      unit: "kg",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "specificHeat1JPerKgK",
      value: input.specificHeat1JPerKgK,
      unit: "J/(kg*K)",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "initialTemp1K",
      value: input.initialTemp1K,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "mass2Kg",
      value: input.mass2Kg,
      unit: "kg",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "specificHeat2JPerKgK",
      value: input.specificHeat2JPerKgK,
      unit: "J/(kg*K)",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "initialTemp2K",
      value: input.initialTemp2K,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      equilibriumTemperatureK: null,
      heatTransferredJoules: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const cap1 = input.mass1Kg * input.specificHeat1JPerKgK;
  const cap2 = input.mass2Kg * input.specificHeat2JPerKgK;
  const equilibriumTemperatureK =
    (cap1 * input.initialTemp1K + cap2 * input.initialTemp2K) / (cap1 + cap2);
  const heatTransferredJoules =
    cap1 * Math.abs(equilibriumTemperatureK - input.initialTemp1K);

  return {
    ok: true,
    equilibriumTemperatureK,
    heatTransferredJoules,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
