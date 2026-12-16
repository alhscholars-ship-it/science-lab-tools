import { SCIENTIFIC_CONSTANTS } from "./constants";
import { validateNumericInputs } from "./validator";

export interface IdealGasPressureResult {
  ok: boolean;
  pressurePascals: number | null;
  pressureKilopascals: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateIdealGasPressure(params: {
  moles: number;
  temperatureKelvin: number;
  volumeCubicMeters: number;
}): IdealGasPressureResult {
  const validation = validateNumericInputs([
    {
      name: "moles",
      value: params.moles,
      unit: "mol",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "temperatureKelvin",
      value: params.temperatureKelvin,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "volumeCubicMeters",
      value: params.volumeCubicMeters,
      unit: "m^3",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      pressurePascals: null,
      pressureKilopascals: null,
      formula: "P = (n * R * T) / V",
      reference: "Ideal Gas Law (IUPAC / SI Units)",
      assumptions: [
        "Point-like gas particles with negligible intermolecular forces",
        "Temperature expressed in Kelvin (T > 0 K)",
      ],
      errors: validation.errors,
    };
  }

  const R = SCIENTIFIC_CONSTANTS.molarGasConstant.value;
  const pressurePascals =
    (params.moles * R * params.temperatureKelvin) / params.volumeCubicMeters;
  const pressureKilopascals = pressurePascals / 1000;

  const finite =
    Number.isFinite(pressurePascals) && Number.isFinite(pressureKilopascals);

  return {
    ok: finite,
    pressurePascals: finite ? pressurePascals : null,
    pressureKilopascals: finite ? pressureKilopascals : null,
    formula: "P = (n * R * T) / V",
    reference: "Ideal Gas Law (IUPAC / SI Units)",
    assumptions: [
      "Point-like gas particles with negligible intermolecular forces",
      "Temperature expressed in Kelvin (T > 0 K)",
    ],
    errors: finite ? [] : ["Computed pressure values are non-finite."],
  };
}
