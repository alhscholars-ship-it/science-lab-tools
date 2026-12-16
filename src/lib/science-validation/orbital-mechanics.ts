import { SCIENTIFIC_CONSTANTS } from "./constants";
import { validateNumericInputs } from "./validator";

export interface OrbitalMechanicsResult {
  ok: boolean;
  orbitalPeriodSeconds: number | null;
  circularSpeedMetersPerSec: number | null;
  formulaPeriod: string;
  formulaSpeed: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateCircularOrbit(params: {
  centralMassKg: number;
  orbitalRadiusMeters: number;
}): OrbitalMechanicsResult {
  const validation = validateNumericInputs([
    {
      name: "centralMassKg",
      value: params.centralMassKg,
      unit: "kg",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
    {
      name: "orbitalRadiusMeters",
      value: params.orbitalRadiusMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  if (!validation.valid) {
    return {
      ok: false,
      orbitalPeriodSeconds: null,
      circularSpeedMetersPerSec: null,
      formulaPeriod: "T = 2 * pi * sqrt(r^3 / (G * M))",
      formulaSpeed: "v = sqrt(G * M / r)",
      reference: "Kepler's Third Law & Newton's Law of Universal Gravitation",
      assumptions: [
        "Circular orbit (eccentricity e = 0)",
        "Central body mass M >> orbiting body mass",
      ],
      errors: validation.errors,
    };
  }

  const G = SCIENTIFIC_CONSTANTS.gravitationalConstant.value;
  const gm = G * params.centralMassKg;
  const r = params.orbitalRadiusMeters;

  const circularSpeedMetersPerSec = Math.sqrt(gm / r);
  const orbitalPeriodSeconds =
    2 * Math.PI * Math.sqrt((r * r * r) / gm);

  const finite =
    Number.isFinite(orbitalPeriodSeconds) &&
    Number.isFinite(circularSpeedMetersPerSec);

  return {
    ok: finite,
    orbitalPeriodSeconds: finite ? orbitalPeriodSeconds : null,
    circularSpeedMetersPerSec: finite ? circularSpeedMetersPerSec : null,
    formulaPeriod: "T = 2 * pi * sqrt(r^3 / (G * M))",
    formulaSpeed: "v = sqrt(G * M / r)",
    reference: "Kepler's Third Law & Newton's Law of Universal Gravitation",
    assumptions: [
      "Circular orbit (eccentricity e = 0)",
      "Central body mass M >> orbiting body mass",
    ],
    errors: finite ? [] : ["Computed orbital values are non-finite."],
  };
}
