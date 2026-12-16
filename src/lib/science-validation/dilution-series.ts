import { validateNumericInputs } from "./validator";

export interface VolumetricDilutionInput {
  initialConcentration: number;
  initialVolume: number;
  finalVolume: number;
  concentrationUnit?: string;
  volumeUnit?: string;
}

export interface VolumetricDilutionResult {
  ok: boolean;
  finalConcentration: number | null;
  dilutionFactor: number | null;
  addedSolventVolume: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateVolumetricDilution(
  input: VolumetricDilutionInput
): VolumetricDilutionResult {
  const concUnit = input.concentrationUnit?.trim() || "mol/L";
  const volUnit = input.volumeUnit?.trim() || "mL";
  const formula = "C_2 = (C_1 * V_1) / V_2; DF = V_2 / V_1; V_added = V_2 - V_1";
  const reference = "Conservation of Solute Amount in Volumetric Dilution (Analytical Chemistry)";
  const assumptions = [
    "Additive ideal volumes with initial concentration C_1 > 0, initial volume V_1 > 0, and final volume V_2 >= V_1",
    "Consistent concentration and volume units across initial and final states",
  ];

  const validation = validateNumericInputs([
    {
      name: "initialConcentration",
      value: input.initialConcentration,
      unit: concUnit,
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "initialVolume",
      value: input.initialVolume,
      unit: volUnit,
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "finalVolume",
      value: input.finalVolume,
      unit: volUnit,
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (
    Number.isFinite(input.initialVolume) &&
    Number.isFinite(input.finalVolume) &&
    input.finalVolume < input.initialVolume
  ) {
    errors.push(
      "finalVolume must be greater than or equal to initialVolume for a dilution."
    );
  }

  if (errors.length > 0) {
    return {
      ok: false,
      finalConcentration: null,
      dilutionFactor: null,
      addedSolventVolume: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const dilutionFactor = input.finalVolume / input.initialVolume;
  const finalConcentration = input.initialConcentration / dilutionFactor;
  const addedSolventVolume = input.finalVolume - input.initialVolume;

  return {
    ok: true,
    finalConcentration,
    dilutionFactor,
    addedSolventVolume,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
