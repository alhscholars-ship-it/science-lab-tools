import { validateNumericInputs } from "./validator";

const COULOMB_CONSTANT_N_M2_C2 = 8.9875517923e9;

export interface CoulombForceInput {
  charge1Coulombs: number;
  charge2Coulombs: number;
  separationMeters: number;
}

export interface CoulombForceResult {
  ok: boolean;
  forceNewtons: number | null;
  interactionType: "attractive" | "repulsive" | "zero" | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export interface ElectricFieldPointInput {
  sourceChargeCoulombs: number;
  distanceMeters: number;
}

export interface ElectricFieldPointResult {
  ok: boolean;
  fieldMagnitudeNewtonsPerCoulomb: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateCoulombForce(
  input: CoulombForceInput
): CoulombForceResult {
  const formula = "F = k_e * |q_1 * q_2| / r^2; k_e = 8.9875517923e9 N*m^2/C^2";
  const reference = "Coulomb's Law of Electrostatics (Vacuum / Free Space)";
  const assumptions = [
    "Point charges q_1 and q_2 in vacuum/free space separated by distance r > 0",
    "Opposite signs produce attractive magnitude; same signs produce repulsive magnitude",
  ];

  const validation = validateNumericInputs([
    {
      name: "charge1Coulombs",
      value: input.charge1Coulombs,
      unit: "C",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "charge2Coulombs",
      value: input.charge2Coulombs,
      unit: "C",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "separationMeters",
      value: input.separationMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      forceNewtons: null,
      interactionType: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const product = input.charge1Coulombs * input.charge2Coulombs;
  const forceNewtons =
    (COULOMB_CONSTANT_N_M2_C2 * Math.abs(product)) /
    (input.separationMeters * input.separationMeters);

  const interactionType: "attractive" | "repulsive" | "zero" =
    product === 0 ? "zero" : product < 0 ? "attractive" : "repulsive";

  return {
    ok: true,
    forceNewtons,
    interactionType,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}

export function calculatePointChargeElectricField(
  input: ElectricFieldPointInput
): ElectricFieldPointResult {
  const formula = "|E| = k_e * |q| / r^2; k_e = 8.9875517923e9 N*m^2/C^2";
  const reference = "Point-Charge Electric Field Magnitude (Electrostatics)";
  const assumptions = [
    "Stationary point charge q in vacuum/free space evaluated at radial distance r > 0",
  ];

  const validation = validateNumericInputs([
    {
      name: "sourceChargeCoulombs",
      value: input.sourceChargeCoulombs,
      unit: "C",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: "distanceMeters",
      value: input.distanceMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      fieldMagnitudeNewtonsPerCoulomb: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const fieldMagnitudeNewtonsPerCoulomb =
    (COULOMB_CONSTANT_N_M2_C2 * Math.abs(input.sourceChargeCoulombs)) /
    (input.distanceMeters * input.distanceMeters);

  return {
    ok: true,
    fieldMagnitudeNewtonsPerCoulomb,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
