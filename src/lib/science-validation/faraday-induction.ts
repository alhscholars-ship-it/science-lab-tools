import { validateNumericInputs } from "./validator";

export interface FaradayFluxEmfInput {
  initialFluxWeber: number;
  finalFluxWeber: number;
  timeIntervalSeconds: number;
  turnsCount?: number;
}

export interface FaradayFluxEmfResult {
  ok: boolean;
  fluxChangeWeber: number | null;
  inducedEmfVolts: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export interface SelfInductanceEmfInput {
  inductanceHenries: number;
  currentChangeAmperes: number;
  timeIntervalSeconds: number;
}

export interface SelfInductanceEmfResult {
  ok: boolean;
  inducedEmfVolts: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateFaradayFluxEmf(
  input: FaradayFluxEmfInput
): FaradayFluxEmfResult {
  const turns = input.turnsCount ?? 1;
  const formula =
    "|emf| = N * |Phi_2 - Phi_1| / delta_t";
  const reference =
    "Faraday's Law of Electromagnetic Induction (Electromagnetism)";
  const assumptions = [
    "Uniform rate approximation over time interval delta_t > 0 s with integer coil turns N >= 1",
    "Magnetic flux Phi_1 and Phi_2 in Webers (Wb); returns magnitude of induced EMF in Volts (V)",
  ];

  const validation = validateNumericInputs([
    {
      name: "initialFluxWeber",
      value: input.initialFluxWeber,
      unit: "Wb",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "finalFluxWeber",
      value: input.finalFluxWeber,
      unit: "Wb",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "timeIntervalSeconds",
      value: input.timeIntervalSeconds,
      unit: "s",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "turnsCount",
      value: turns,
      unit: "turns",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (Number.isFinite(turns) && !Number.isInteger(turns)) {
    errors.push("turnsCount must be a positive integer.");
  }

  if (errors.length > 0) {
    return {
      ok: false,
      fluxChangeWeber: null,
      inducedEmfVolts: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const fluxChangeWeber = input.finalFluxWeber - input.initialFluxWeber;
  const inducedEmfVolts =
    (turns * Math.abs(fluxChangeWeber)) / input.timeIntervalSeconds;

  return {
    ok: true,
    fluxChangeWeber,
    inducedEmfVolts,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}

export function calculateSelfInductanceEmf(
  input: SelfInductanceEmfInput
): SelfInductanceEmfResult {
  const formula = "|emf_L| = L * |delta_I| / delta_t";
  const reference =
    "Self-Induced Electromotive Force in an Inductor (Circuit Electrodynamics)";
  const assumptions = [
    "Inductance L >= 0 H, current change delta_I in Amperes (A), and elapsed time delta_t > 0 s",
  ];

  const validation = validateNumericInputs([
    {
      name: "inductanceHenries",
      value: input.inductanceHenries,
      unit: "H",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "currentChangeAmperes",
      value: input.currentChangeAmperes,
      unit: "A",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "timeIntervalSeconds",
      value: input.timeIntervalSeconds,
      unit: "s",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      inducedEmfVolts: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const inducedEmfVolts =
    (input.inductanceHenries * Math.abs(input.currentChangeAmperes)) /
    input.timeIntervalSeconds;

  return {
    ok: true,
    inducedEmfVolts,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
