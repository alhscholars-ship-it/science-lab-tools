import { validateNumericInputs } from "./validator";

export interface HookesLawSpringInput {
  springConstantNPerM: number;
  displacementMeters: number;
  youngsModulusPa?: number;
  strainDimensionless?: number;
}

export interface HookesLawSpringResult {
  ok: boolean;
  restoringForceNewtons: number | null;
  forceMagnitudeNewtons: number | null;
  springPotentialEnergyJoules: number | null;
  tensileStressPa: number | null;
  strainEnergyDensityJoulesPerM3: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateHookesLawAndElasticity(
  input: HookesLawSpringInput
): HookesLawSpringResult {
  const formula =
    "F_s = -k * x; U_s = 0.5 * k * x^2; sigma = E * strain; u = 0.5 * E * strain^2";
  const reference =
    "Hooke's Law for Linear Springs & Linear Elastic Stress-Strain (Classical Mechanics)";
  const assumptions = [
    "Linear elastic regime with spring constant k >= 0 N/m and displacement x in meters",
    "Optional normal stress and strain energy density assume Young's modulus E >= 0 Pa within the elastic limit",
  ];

  const checks = [
    {
      name: "springConstantNPerM",
      value: input.springConstantNPerM,
      unit: "N/m",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "displacementMeters",
      value: input.displacementMeters,
      unit: "m",
      allowNegative: true,
      allowZero: true,
    },
  ];

  if (input.youngsModulusPa !== undefined) {
    checks.push({
      name: "youngsModulusPa",
      value: input.youngsModulusPa,
      unit: "Pa",
      min: 0,
      allowZero: true,
      allowNegative: false,
    });
  }

  if (input.strainDimensionless !== undefined) {
    checks.push({
      name: "strainDimensionless",
      value: input.strainDimensionless,
      unit: "ratio",
      allowNegative: true,
      allowZero: true,
    });
  }

  const validation = validateNumericInputs(checks);
  if (!validation.valid) {
    return {
      ok: false,
      restoringForceNewtons: null,
      forceMagnitudeNewtons: null,
      springPotentialEnergyJoules: null,
      tensileStressPa: null,
      strainEnergyDensityJoulesPerM3: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const restoringForceNewtons =
    -input.springConstantNPerM * input.displacementMeters;
  const forceMagnitudeNewtons = Math.abs(restoringForceNewtons);
  const springPotentialEnergyJoules =
    0.5 *
    input.springConstantNPerM *
    input.displacementMeters *
    input.displacementMeters;

  const hasElasticContinuum =
    input.youngsModulusPa !== undefined &&
    input.strainDimensionless !== undefined;
  const tensileStressPa = hasElasticContinuum
    ? input.youngsModulusPa! * input.strainDimensionless!
    : null;
  const strainEnergyDensityJoulesPerM3 = hasElasticContinuum
    ? 0.5 *
      input.youngsModulusPa! *
      input.strainDimensionless! *
      input.strainDimensionless!
    : null;

  return {
    ok: true,
    restoringForceNewtons,
    forceMagnitudeNewtons,
    springPotentialEnergyJoules,
    tensileStressPa,
    strainEnergyDensityJoulesPerM3,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
