import { validateNumericInputs } from "./validator";

const PLANCK_CONSTANT_J_S = 6.62607015e-34;
const SPEED_OF_LIGHT_M_S = 299792458;

export interface PhotonEnergyInput {
  wavelengthMeters: number;
}

export interface PhotonEnergyResult {
  ok: boolean;
  energyJoules: number | null;
  energyElectronVolts: number | null;
  frequencyHz: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export interface DeBroglieWavelengthInput {
  massKg: number;
  velocityMetersPerSec: number;
}

export interface DeBroglieWavelengthResult {
  ok: boolean;
  momentumKgMS: number | null;
  wavelengthMeters: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

const ELECTRON_VOLT_J = 1.602176634e-19;

export function calculatePhotonEnergy(
  input: PhotonEnergyInput
): PhotonEnergyResult {
  const formula = "E = h * c / lambda; f = c / lambda";
  const reference = "Planck-Einstein Relation & Electromagnetic Wave Dispersion (CODATA)";
  const assumptions = [
    "Vacuum propagation with wavelength lambda > 0 m, h = 6.62607015e-34 J*s, and c = 299792458 m/s",
    "1 eV = 1.602176634e-19 J",
  ];

  const validation = validateNumericInputs([
    {
      name: "wavelengthMeters",
      value: input.wavelengthMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      energyJoules: null,
      energyElectronVolts: null,
      frequencyHz: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const frequencyHz = SPEED_OF_LIGHT_M_S / input.wavelengthMeters;
  const energyJoules = PLANCK_CONSTANT_J_S * frequencyHz;
  const energyElectronVolts = energyJoules / ELECTRON_VOLT_J;

  return {
    ok: true,
    energyJoules,
    energyElectronVolts,
    frequencyHz,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}

export function calculateDeBroglieWavelength(
  input: DeBroglieWavelengthInput
): DeBroglieWavelengthResult {
  const formula = "lambda_d = h / (m * v); p = m * v";
  const reference = "De Broglie Matter Wavelength Relation (Non-Relativistic Limit)";
  const assumptions = [
    "Non-relativistic particle speed 0 < v < c with mass m > 0 kg and h = 6.62607015e-34 J*s",
  ];

  const validation = validateNumericInputs([
    {
      name: "massKg",
      value: input.massKg,
      unit: "kg",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "velocityMetersPerSec",
      value: input.velocityMetersPerSec,
      unit: "m/s",
      min: 0,
      max: SPEED_OF_LIGHT_M_S,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (
    Number.isFinite(input.velocityMetersPerSec) &&
    input.velocityMetersPerSec >= SPEED_OF_LIGHT_M_S
  ) {
    errors.push(
      "velocityMetersPerSec must be strictly less than the speed of light c (299792458 m/s)."
    );
  }

  if (errors.length > 0) {
    return {
      ok: false,
      momentumKgMS: null,
      wavelengthMeters: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const momentumKgMS = input.massKg * input.velocityMetersPerSec;
  const wavelengthMeters = PLANCK_CONSTANT_J_S / momentumKgMS;

  return {
    ok: true,
    momentumKgMS,
    wavelengthMeters,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
