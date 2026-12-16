import { validateNumericInputs } from "./validator";

const BOHR_RADIUS_M = 5.29177210903e-11;
const RYDBERG_ENERGY_EV = 13.605693122994;
const PLANCK_CONSTANT_J_S = 6.62607015e-34;
const SPEED_OF_LIGHT_M_S = 299792458;
const ELECTRON_VOLT_J = 1.602176634e-19;

export interface BohrRydbergInput {
  initialPrincipalN: number;
  finalPrincipalN: number;
  atomicNumberZ?: number;
}

export interface BohrRydbergResult {
  ok: boolean;
  initialRadiusMeters: number | null;
  finalRadiusMeters: number | null;
  initialEnergyEv: number | null;
  finalEnergyEv: number | null;
  transitionType: "emission" | "absorption" | null;
  photonEnergyEv: number | null;
  photonWavelengthMeters: number | null;
  wavenumberPerMeter: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateBohrRydbergTransition(
  input: BohrRydbergInput
): BohrRydbergResult {
  const z = input.atomicNumberZ ?? 1;
  const formula =
    "r_n = (n^2 * a_0) / Z; E_n = -(13.605693122994 eV * Z^2) / n^2; lambda = (h * c) / |E_i - E_f|";
  const reference =
    "Bohr Model & Rydberg Spectral Transitions for Hydrogen-Like Atoms (CODATA 2018/2022)";
  const assumptions = [
    "Single-electron hydrogenic ion with integer atomic number Z >= 1 (default Z = 1 for Hydrogen)",
    "Distinct positive integer principal quantum numbers n_i >= 1 and n_f >= 1 (n_i != n_f); infinite nuclear mass limit",
  ];

  const validation = validateNumericInputs([
    {
      name: "initialPrincipalN",
      value: input.initialPrincipalN,
      unit: "n_i",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "finalPrincipalN",
      value: input.finalPrincipalN,
      unit: "n_f",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "atomicNumberZ",
      value: z,
      unit: "Z",
      min: 1,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (
    Number.isFinite(input.initialPrincipalN) &&
    !Number.isInteger(input.initialPrincipalN)
  ) {
    errors.push("initialPrincipalN must be a positive integer.");
  }
  if (
    Number.isFinite(input.finalPrincipalN) &&
    !Number.isInteger(input.finalPrincipalN)
  ) {
    errors.push("finalPrincipalN must be a positive integer.");
  }
  if (Number.isFinite(z) && !Number.isInteger(z)) {
    errors.push("atomicNumberZ must be a positive integer.");
  }
  if (
    Number.isFinite(input.initialPrincipalN) &&
    Number.isFinite(input.finalPrincipalN) &&
    input.initialPrincipalN === input.finalPrincipalN
  ) {
    errors.push(
      "initialPrincipalN and finalPrincipalN must differ for a radiative transition."
    );
  }

  if (errors.length > 0) {
    return {
      ok: false,
      initialRadiusMeters: null,
      finalRadiusMeters: null,
      initialEnergyEv: null,
      finalEnergyEv: null,
      transitionType: null,
      photonEnergyEv: null,
      photonWavelengthMeters: null,
      wavenumberPerMeter: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const initialRadiusMeters =
    (input.initialPrincipalN * input.initialPrincipalN * BOHR_RADIUS_M) / z;
  const finalRadiusMeters =
    (input.finalPrincipalN * input.finalPrincipalN * BOHR_RADIUS_M) / z;

  const initialEnergyEv =
    -(RYDBERG_ENERGY_EV * z * z) /
    (input.initialPrincipalN * input.initialPrincipalN);
  const finalEnergyEv =
    -(RYDBERG_ENERGY_EV * z * z) /
    (input.finalPrincipalN * input.finalPrincipalN);

  const transitionType: "emission" | "absorption" =
    input.initialPrincipalN > input.finalPrincipalN ? "emission" : "absorption";
  const photonEnergyEv = Math.abs(initialEnergyEv - finalEnergyEv);
  const photonEnergyJoules = photonEnergyEv * ELECTRON_VOLT_J;
  const photonWavelengthMeters =
    (PLANCK_CONSTANT_J_S * SPEED_OF_LIGHT_M_S) / photonEnergyJoules;
  const wavenumberPerMeter = 1 / photonWavelengthMeters;

  return {
    ok: true,
    initialRadiusMeters,
    finalRadiusMeters,
    initialEnergyEv,
    finalEnergyEv,
    transitionType,
    photonEnergyEv,
    photonWavelengthMeters,
    wavenumberPerMeter,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
