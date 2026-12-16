import { describe, expect, it } from "vitest";
import { calculateAcCircuit } from "../ac-circuit";

describe("calculateAcCircuit", () => {
  it("computes reactances, impedance, power factor, and real/reactive power", () => {
    // R = 30 Ohm, X_L = 40 Ohm (L = 40 / (2*pi*50)), X_C = 0 -> |Z| = 50 Ohm, PF = 0.6
    const res = calculateAcCircuit({
      resistanceOhms: 30,
      frequencyHz: 50,
      inductanceHenrys: 40 / (2 * Math.PI * 50),
      rmsVoltageVolts: 100,
    });

    expect(res.ok).toBe(true);
    expect(res.inductiveReactanceOhms).toBeCloseTo(40, 8);
    expect(res.impedanceOhms).toBeCloseTo(50, 8);
    expect(res.powerFactor).toBeCloseTo(0.6, 8);
    expect(res.rmsCurrentAmperes).toBeCloseTo(2, 8);
    expect(res.realPowerWatts).toBeCloseTo(120, 6);
    expect(res.reactivePowerVar).toBeCloseTo(160, 6);
  });

  it("rejects zero/negative frequency or zero/negative capacitance", () => {
    const bad = calculateAcCircuit({
      resistanceOhms: 10,
      frequencyHz: 0,
      capacitanceFarads: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
