import { validateNumericInputs } from "./validator";

export interface AcCircuitInput {
  resistanceOhms: number;
  frequencyHz: number;
  inductanceHenrys?: number;
  capacitanceFarads?: number;
  rmsVoltageVolts?: number;
}

export interface AcCircuitResult {
  ok: boolean;
  angularFrequencyRadPerSec: number | null;
  inductiveReactanceOhms: number | null;
  capacitiveReactanceOhms: number | null;
  netReactanceOhms: number | null;
  impedanceOhms: number | null;
  phaseAngleRadians: number | null;
  phaseAngleDegrees: number | null;
  powerFactor: number | null;
  rmsCurrentAmperes: number | null;
  apparentPowerVa: number | null;
  realPowerWatts: number | null;
  reactivePowerVar: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateAcCircuit(input: AcCircuitInput): AcCircuitResult {
  const formula =
    "omega = 2*pi*f; X_L = omega*L; X_C = 1/(omega*C); |Z| = sqrt(R^2 + (X_L - X_C)^2); PF = R / |Z|";
  const reference =
    "Sinusoidal Steady-State AC RLC Phasor Impedance & Power Factor Analysis";
  const assumptions = [
    "Sinusoidal steady-state excitation at frequency f > 0 Hz with resistance R >= 0 Ohm",
    "Inductance L >= 0 H gives X_L = omega*L; capacitance C > 0 F gives X_C = 1/(omega*C); |Z| > 0 required for current/power",
  ];

  const checks: Parameters<typeof validateNumericInputs>[0] = [
    {
      name: "resistanceOhms",
      value: input.resistanceOhms,
      unit: "Ohm",
      min: 0,
      allowZero: true,
      allowNegative: false,
    },
    {
      name: "frequencyHz",
      value: input.frequencyHz,
      unit: "Hz",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ];

  if (input.inductanceHenrys !== undefined) {
    checks.push({
      name: "inductanceHenrys",
      value: input.inductanceHenrys,
      unit: "H",
      min: 0,
      allowZero: true,
      allowNegative: false,
    });
  }

  if (input.capacitanceFarads !== undefined) {
    checks.push({
      name: "capacitanceFarads",
      value: input.capacitanceFarads,
      unit: "F",
      min: 0,
      allowZero: false,
      allowNegative: false,
    });
  }

  if (input.rmsVoltageVolts !== undefined) {
    checks.push({
      name: "rmsVoltageVolts",
      value: input.rmsVoltageVolts,
      unit: "V",
      min: 0,
      allowZero: true,
      allowNegative: false,
    });
  }

  const validation = validateNumericInputs(checks);
  if (!validation.valid) {
    return {
      ok: false,
      angularFrequencyRadPerSec: null,
      inductiveReactanceOhms: null,
      capacitiveReactanceOhms: null,
      netReactanceOhms: null,
      impedanceOhms: null,
      phaseAngleRadians: null,
      phaseAngleDegrees: null,
      powerFactor: null,
      rmsCurrentAmperes: null,
      apparentPowerVa: null,
      realPowerWatts: null,
      reactivePowerVar: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const omega = 2 * Math.PI * input.frequencyHz;
  const inductiveReactanceOhms =
    input.inductanceHenrys !== undefined ? omega * input.inductanceHenrys : 0;
  const capacitiveReactanceOhms =
    input.capacitanceFarads !== undefined
      ? 1 / (omega * input.capacitanceFarads)
      : 0;
  const netReactanceOhms = inductiveReactanceOhms - capacitiveReactanceOhms;
  const impedanceOhms = Math.hypot(input.resistanceOhms, netReactanceOhms);

  const phaseAngleRadians =
    impedanceOhms > 0 ? Math.atan2(netReactanceOhms, input.resistanceOhms) : 0;
  const phaseAngleDegrees = (phaseAngleRadians * 180) / Math.PI;
  const powerFactor =
    impedanceOhms > 0 ? input.resistanceOhms / impedanceOhms : 1;

  let rmsCurrentAmperes: number | null = null;
  let apparentPowerVa: number | null = null;
  let realPowerWatts: number | null = null;
  let reactivePowerVar: number | null = null;

  if (input.rmsVoltageVolts !== undefined && impedanceOhms > 0) {
    rmsCurrentAmperes = input.rmsVoltageVolts / impedanceOhms;
    apparentPowerVa = input.rmsVoltageVolts * rmsCurrentAmperes;
    realPowerWatts = apparentPowerVa * Math.cos(phaseAngleRadians);
    reactivePowerVar = apparentPowerVa * Math.sin(phaseAngleRadians);
  }

  return {
    ok: true,
    angularFrequencyRadPerSec: omega,
    inductiveReactanceOhms,
    capacitiveReactanceOhms,
    netReactanceOhms,
    impedanceOhms,
    phaseAngleRadians,
    phaseAngleDegrees,
    powerFactor,
    rmsCurrentAmperes,
    apparentPowerVa,
    realPowerWatts,
    reactivePowerVar,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
