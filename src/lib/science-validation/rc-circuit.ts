import { validateNumericInputs } from "./validator";

export interface RcCircuitInput {
  resistanceOhms: number;
  capacitanceFarads: number;
  sourceVoltageVolts: number;
  elapsedTimeSeconds: number;
  mode?: "charge" | "discharge";
}

export interface RcCircuitResult {
  ok: boolean;
  timeConstantSeconds: number | null;
  capacitorVoltageVolts: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateRcCircuit(input: RcCircuitInput): RcCircuitResult {
  const mode = input.mode ?? "charge";
  const formula =
    mode === "discharge"
      ? "tau = R * C; V_c(t) = V_0 * exp(-t / tau)"
      : "tau = R * C; V_c(t) = V_s * (1 - exp(-t / tau))";
  const reference = "First-Order RC Transient Response (Circuit Theory)";
  const assumptions = [
    "Ideal lumped resistor R > 0 and capacitor C > 0 with zero initial charge when charging from 0 V",
    "Elapsed time t >= 0 and finite source/initial voltage V",
  ];

  const validation = validateNumericInputs([
    {
      name: "resistanceOhms",
      value: input.resistanceOhms,
      unit: "Ohm",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "capacitanceFarads",
      value: input.capacitanceFarads,
      unit: "F",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "sourceVoltageVolts",
      value: input.sourceVoltageVolts,
      unit: "V",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "elapsedTimeSeconds",
      value: input.elapsedTimeSeconds,
      unit: "s",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      timeConstantSeconds: null,
      capacitorVoltageVolts: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const timeConstantSeconds = input.resistanceOhms * input.capacitanceFarads;
  const decayFactor = Math.exp(-input.elapsedTimeSeconds / timeConstantSeconds);
  const capacitorVoltageVolts =
    mode === "discharge"
      ? input.sourceVoltageVolts * decayFactor
      : input.sourceVoltageVolts * (1 - decayFactor);

  return {
    ok: true,
    timeConstantSeconds,
    capacitorVoltageVolts,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
