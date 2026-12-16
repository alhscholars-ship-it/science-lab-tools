import { validateNumericInputs } from "./validator";

export interface CarnotThermodynamicsInput {
  hotReservoirTempK: number;
  coldReservoirTempK: number;
  hotReservoirHeatJoules?: number;
}

export interface CarnotThermodynamicsResult {
  ok: boolean;
  carnotEfficiency: number | null;
  carnotEfficiencyPercent: number | null;
  refrigeratorCop: number | null;
  heatPumpCop: number | null;
  maxWorkOutputJoules: number | null;
  minColdHeatRejectedJoules: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateCarnotThermodynamics(
  input: CarnotThermodynamicsInput
): CarnotThermodynamicsResult {
  const formula =
    "eta_Carnot = 1 - (T_C / T_H); COP_R = T_C / (T_H - T_C); COP_HP = T_H / (T_H - T_C); W_max = eta_Carnot * Q_H";
  const reference =
    "Second Law of Thermodynamics — Reversible Carnot Engine, Refrigerator & Heat Pump Bounds";
  const assumptions = [
    "Reversible cyclic heat engine / heat pump operating between two constant-temperature thermal reservoirs",
    "Absolute temperatures in Kelvin satisfying 0 < T_C < T_H; optional heat absorbed from hot reservoir Q_H >= 0 J",
  ];

  const checks = [
    {
      name: "hotReservoirTempK",
      value: input.hotReservoirTempK,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "coldReservoirTempK",
      value: input.coldReservoirTempK,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ];

  if (input.hotReservoirHeatJoules !== undefined) {
    checks.push({
      name: "hotReservoirHeatJoules",
      value: input.hotReservoirHeatJoules,
      unit: "J",
      min: 0,
      allowZero: true,
      allowNegative: false,
    });
  }

  const validation = validateNumericInputs(checks);
  const errors = [...validation.errors];

  if (
    Number.isFinite(input.hotReservoirTempK) &&
    Number.isFinite(input.coldReservoirTempK) &&
    input.coldReservoirTempK >= input.hotReservoirTempK
  ) {
    errors.push(
      "coldReservoirTempK must be strictly less than hotReservoirTempK."
    );
  }

  if (errors.length > 0) {
    return {
      ok: false,
      carnotEfficiency: null,
      carnotEfficiencyPercent: null,
      refrigeratorCop: null,
      heatPumpCop: null,
      maxWorkOutputJoules: null,
      minColdHeatRejectedJoules: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const deltaT = input.hotReservoirTempK - input.coldReservoirTempK;
  const carnotEfficiency = 1 - input.coldReservoirTempK / input.hotReservoirTempK;
  const carnotEfficiencyPercent = carnotEfficiency * 100;
  const refrigeratorCop = input.coldReservoirTempK / deltaT;
  const heatPumpCop = input.hotReservoirTempK / deltaT;

  const maxWorkOutputJoules =
    input.hotReservoirHeatJoules !== undefined
      ? carnotEfficiency * input.hotReservoirHeatJoules
      : null;
  const minColdHeatRejectedJoules =
    input.hotReservoirHeatJoules !== undefined && maxWorkOutputJoules !== null
      ? input.hotReservoirHeatJoules - maxWorkOutputJoules
      : null;

  return {
    ok: true,
    carnotEfficiency,
    carnotEfficiencyPercent,
    refrigeratorCop,
    heatPumpCop,
    maxWorkOutputJoules,
    minColdHeatRejectedJoules,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
