import { validateNumericInputs } from "./validator";

const MOLAR_GAS_CONSTANT_J_MOL_K = 8.314462618;
const FARADAY_CONSTANT_C_MOL = 96485.33212;

export interface NernstPotentialInput {
  standardPotentialVolts: number;
  temperatureKelvin: number;
  electronsTransferred: number;
  reactionQuotient: number;
}

export interface NernstPotentialResult {
  ok: boolean;
  cellPotentialVolts: number | null;
  thermalVoltagePerElectronVolts: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateNernstPotential(
  input: NernstPotentialInput
): NernstPotentialResult {
  const formula = "E = E^0 - (R * T / (n * F)) * ln(Q)";
  const reference = "Nernst Equation (IUPAC Electrochemistry)";
  const assumptions = [
    "Integer electron count n >= 1, absolute temperature T > 0 K, and positive reaction quotient Q > 0",
    "Activities approximated by concentration/partial-pressure quotient Q with R = 8.314462618 J/(mol*K) and F = 96485.33212 C/mol",
  ];

  const validation = validateNumericInputs([
    {
      name: "standardPotentialVolts",
      value: input.standardPotentialVolts,
      unit: "V",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "temperatureKelvin",
      value: input.temperatureKelvin,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "electronsTransferred",
      value: input.electronsTransferred,
      unit: "mol_e^-",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "reactionQuotient",
      value: input.reactionQuotient,
      unit: "Q",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (
    Number.isFinite(input.electronsTransferred) &&
    !Number.isInteger(input.electronsTransferred)
  ) {
    errors.push("electronsTransferred must be an integer.");
  }

  if (errors.length > 0) {
    return {
      ok: false,
      cellPotentialVolts: null,
      thermalVoltagePerElectronVolts: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const thermalVoltagePerElectronVolts =
    (MOLAR_GAS_CONSTANT_J_MOL_K * input.temperatureKelvin) /
    (input.electronsTransferred * FARADAY_CONSTANT_C_MOL);
  const cellPotentialVolts =
    input.standardPotentialVolts -
    thermalVoltagePerElectronVolts * Math.log(input.reactionQuotient);

  return {
    ok: true,
    cellPotentialVolts,
    thermalVoltagePerElectronVolts,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
