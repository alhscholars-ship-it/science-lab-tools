import { validateNumericInputs } from "./validator";

const STEFAN_BOLTZMANN_W_M2_K4 = 5.670374419e-8;
const WIEN_DISPLACEMENT_M_K = 2.897771955e-3;

export interface BlackbodyRadiationInput {
  temperatureKelvin: number;
  surfaceAreaSquareMeters: number;
  emissivity?: number;
}

export interface BlackbodyRadiationResult {
  ok: boolean;
  radiantExitanceWPerM2: number | null;
  radiatedPowerWatts: number | null;
  peakWavelengthMeters: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateBlackbodyRadiation(
  input: BlackbodyRadiationInput
): BlackbodyRadiationResult {
  const emissivity = input.emissivity ?? 1;
  const formula =
    "P = epsilon * sigma * A * T^4; lambda_max = b / T (sigma = 5.670374419e-8 W/(m^2*K^4))";
  const reference =
    "Stefan-Boltzmann Law & Wien Displacement Law (Thermal Radiation / CODATA)";
  const assumptions = [
    "Absolute temperature T > 0 K, surface area A > 0 m^2, and emissivity epsilon in (0, 1] (default 1 for ideal blackbody)",
    "Hemispherical total thermal emission into vacuum/surroundings",
  ];

  const validation = validateNumericInputs([
    {
      name: "temperatureKelvin",
      value: input.temperatureKelvin,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "surfaceAreaSquareMeters",
      value: input.surfaceAreaSquareMeters,
      unit: "m^2",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "emissivity",
      value: emissivity,
      unit: "epsilon",
      min: 0,
      max: 1,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      radiantExitanceWPerM2: null,
      radiatedPowerWatts: null,
      peakWavelengthMeters: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const t4 = Math.pow(input.temperatureKelvin, 4);
  const radiantExitanceWPerM2 =
    emissivity * STEFAN_BOLTZMANN_W_M2_K4 * t4;
  const radiatedPowerWatts =
    radiantExitanceWPerM2 * input.surfaceAreaSquareMeters;
  const peakWavelengthMeters =
    WIEN_DISPLACEMENT_M_K / input.temperatureKelvin;

  return {
    ok: true,
    radiantExitanceWPerM2,
    radiatedPowerWatts,
    peakWavelengthMeters,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
