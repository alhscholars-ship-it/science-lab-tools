import { validateNumericInputs } from "./validator";

export interface ColligativePropertiesInput {
  molalityMolPerKg: number;
  vantHoffFactorI?: number;
  ebullioscopicConstantKb?: number;
  cryoscopicConstantKf?: number;
  pureBoilingPointK?: number;
  pureFreezingPointK?: number;
}

export interface ColligativePropertiesResult {
  ok: boolean;
  boilingPointElevationK: number | null;
  freezingPointDepressionK: number | null;
  elevatedBoilingPointK: number | null;
  depressedFreezingPointK: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateColligativeProperties(
  input: ColligativePropertiesInput
): ColligativePropertiesResult {
  const iFactor = input.vantHoffFactorI ?? 1;
  const kb = input.ebullioscopicConstantKb ?? 0.512;
  const kf = input.cryoscopicConstantKf ?? 1.86;

  const formula =
    "delta_T_b = i * K_b * m; delta_T_f = i * K_f * m; T_b' = T_b0 + delta_T_b; T_f' = T_f0 - delta_T_f";
  const reference =
    "Dilute Colligative Boiling-Point Elevation & Freezing-Point Depression (Physical Chemistry)";
  const assumptions = [
    "Non-volatile solute in dilute solution with molality m >= 0 mol/kg, van 't Hoff factor i > 0, and K_b >= 0, K_f >= 0",
    "Defaults K_b = 0.512 K*kg/mol and K_f = 1.86 K*kg/mol (water at 1 atm) when omitted",
  ];

  const checks = [
    {
      name: "molalityMolPerKg",
      value: input.molalityMolPerKg,
      unit: "mol/kg",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "vantHoffFactorI",
      value: iFactor,
      unit: "i",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "ebullioscopicConstantKb",
      value: kb,
      unit: "K*kg/mol",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "cryoscopicConstantKf",
      value: kf,
      unit: "K*kg/mol",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
  ];

  if (input.pureBoilingPointK !== undefined) {
    checks.push({
      name: "pureBoilingPointK",
      value: input.pureBoilingPointK,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  if (input.pureFreezingPointK !== undefined) {
    checks.push({
      name: "pureFreezingPointK",
      value: input.pureFreezingPointK,
      unit: "K",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  const validation = validateNumericInputs(checks);
  if (!validation.valid) {
    return {
      ok: false,
      boilingPointElevationK: null,
      freezingPointDepressionK: null,
      elevatedBoilingPointK: null,
      depressedFreezingPointK: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const boilingPointElevationK = iFactor * kb * input.molalityMolPerKg;
  const freezingPointDepressionK = iFactor * kf * input.molalityMolPerKg;
  const elevatedBoilingPointK =
    input.pureBoilingPointK !== undefined
      ? input.pureBoilingPointK + boilingPointElevationK
      : null;
  const depressedFreezingPointK =
    input.pureFreezingPointK !== undefined
      ? input.pureFreezingPointK - freezingPointDepressionK
      : null;

  return {
    ok: true,
    boilingPointElevationK,
    freezingPointDepressionK,
    elevatedBoilingPointK,
    depressedFreezingPointK,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
