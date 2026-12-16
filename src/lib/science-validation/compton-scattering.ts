import { validateNumericInputs } from "./validator";
import { convertAngleToRadians, type AngleUnit } from "./units";

const PLANCK_CONSTANT_J_S = 6.62607015e-34;
const SPEED_OF_LIGHT_M_S = 299792458;
const ELECTRON_MASS_KG = 9.1093837015e-31;
const ELECTRON_VOLT_J = 1.602176634e-19;

export interface ComptonScatteringInput {
  incidentWavelengthMeters: number;
  scatteringAngle: number;
  angleUnit?: AngleUnit;
  scattererMassKg?: number;
}

export interface ComptonScatteringResult {
  ok: boolean;
  comptonWavelengthMeters: number | null;
  wavelengthShiftMeters: number | null;
  scatteredWavelengthMeters: number | null;
  scatteredPhotonEnergyElectronVolts: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateComptonScattering(
  input: ComptonScatteringInput
): ComptonScatteringResult {
  const angleUnit: AngleUnit = input.angleUnit ?? "deg";
  const massKg = input.scattererMassKg ?? ELECTRON_MASS_KG;
  const formula =
    "lambda_C = h / (m * c); delta_lambda = lambda_C * (1 - cos(theta)); lambda' = lambda + delta_lambda";
  const reference =
    "Compton X-Ray / Gamma-Ray Inelastic Scattering (Quantum Electrodynamics / CODATA)";
  const assumptions = [
    "Elastic photon-scatterer recoil model with incident wavelength lambda > 0 m, mass m > 0 kg, and angle theta in [0, 180] degrees",
    "Defaults to electron rest mass m_e = 9.1093837015e-31 kg when scattererMassKg is omitted",
  ];

  const angleConv = convertAngleToRadians(input.scatteringAngle, angleUnit);
  const errors: string[] = [];
  if (!angleConv.ok && angleConv.error) {
    errors.push(angleConv.error);
  }

  const thetaRad = angleConv.valueRad ?? Number.NaN;
  const validation = validateNumericInputs([
    {
      name: "incidentWavelengthMeters",
      value: input.incidentWavelengthMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "scatteringAngleRad",
      value: thetaRad,
      unit: "rad",
      min: 0,
      max: Math.PI,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "scattererMassKg",
      value: massKg,
      unit: "kg",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  errors.push(...validation.errors);
  if (errors.length > 0) {
    return {
      ok: false,
      comptonWavelengthMeters: null,
      wavelengthShiftMeters: null,
      scatteredWavelengthMeters: null,
      scatteredPhotonEnergyElectronVolts: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const comptonWavelengthMeters =
    PLANCK_CONSTANT_J_S / (massKg * SPEED_OF_LIGHT_M_S);
  const wavelengthShiftMeters =
    comptonWavelengthMeters * (1 - Math.cos(thetaRad));
  const scatteredWavelengthMeters =
    input.incidentWavelengthMeters + wavelengthShiftMeters;
  const scatteredEnergyJoules =
    (PLANCK_CONSTANT_J_S * SPEED_OF_LIGHT_M_S) / scatteredWavelengthMeters;
  const scatteredPhotonEnergyElectronVolts =
    scatteredEnergyJoules / ELECTRON_VOLT_J;

  return {
    ok: true,
    comptonWavelengthMeters,
    wavelengthShiftMeters,
    scatteredWavelengthMeters,
    scatteredPhotonEnergyElectronVolts,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
