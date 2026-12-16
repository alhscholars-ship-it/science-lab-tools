import { validateNumericInputs } from "./validator";

const VACUUM_PERMITTIVITY_F_M = 8.8541878128e-12;

export interface ParallelPlateCapacitorInput {
  plateAreaSquareMeters: number;
  plateSeparationMeters: number;
  voltageVolts: number;
  relativePermittivity?: number;
}

export interface ParallelPlateCapacitorResult {
  ok: boolean;
  capacitanceFarads: number | null;
  storedChargeCoulombs: number | null;
  storedEnergyJoules: number | null;
  uniformFieldVoltsPerMeter: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateParallelPlateCapacitor(
  input: ParallelPlateCapacitorInput
): ParallelPlateCapacitorResult {
  const epsilonR = input.relativePermittivity ?? 1;
  const formula =
    "C = (epsilon_0 * epsilon_r * A) / d; Q = C * V; U = 0.5 * C * V^2; E = V / d";
  const reference =
    "Parallel-Plate Capacitor & Uniform Electric Field (Electrostatics / CODATA)";
  const assumptions = [
    "Negligible edge/fringing effects with plate area A > 0 m^2, separation d > 0 m, and relative permittivity epsilon_r >= 1",
    "Linear dielectric with vacuum permittivity epsilon_0 = 8.8541878128e-12 F/m",
  ];

  const validation = validateNumericInputs([
    {
      name: "plateAreaSquareMeters",
      value: input.plateAreaSquareMeters,
      unit: "m^2",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "plateSeparationMeters",
      value: input.plateSeparationMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "voltageVolts",
      value: input.voltageVolts,
      unit: "V",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "relativePermittivity",
      value: epsilonR,
      unit: "epsilon_r",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      capacitanceFarads: null,
      storedChargeCoulombs: null,
      storedEnergyJoules: null,
      uniformFieldVoltsPerMeter: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const capacitanceFarads =
    (VACUUM_PERMITTIVITY_F_M * epsilonR * input.plateAreaSquareMeters) /
    input.plateSeparationMeters;
  const storedChargeCoulombs = capacitanceFarads * input.voltageVolts;
  const storedEnergyJoules =
    0.5 * capacitanceFarads * input.voltageVolts * input.voltageVolts;
  const uniformFieldVoltsPerMeter =
    input.voltageVolts / input.plateSeparationMeters;

  return {
    ok: true,
    capacitanceFarads,
    storedChargeCoulombs,
    storedEnergyJoules,
    uniformFieldVoltsPerMeter,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
