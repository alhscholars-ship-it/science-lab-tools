import { describe, expect, it } from "vitest";
import { calculateRcCircuit } from "../rc-circuit";

describe("calculateRcCircuit", () => {
  it("computes charging and discharging voltage across one time constant", () => {
    const charge = calculateRcCircuit({
      resistanceOhms: 1000,
      capacitanceFarads: 0.001,
      sourceVoltageVolts: 10,
      elapsedTimeSeconds: 1,
      mode: "charge",
    });
    expect(charge.ok).toBe(true);
    expect(charge.timeConstantSeconds).toBeCloseTo(1, 10);
    expect(charge.capacitorVoltageVolts!).toBeCloseTo(10 * (1 - Math.exp(-1)), 8);

    const discharge = calculateRcCircuit({
      resistanceOhms: 1000,
      capacitanceFarads: 0.001,
      sourceVoltageVolts: 10,
      elapsedTimeSeconds: 1,
      mode: "discharge",
    });
    expect(discharge.ok).toBe(true);
    expect(discharge.capacitorVoltageVolts!).toBeCloseTo(10 * Math.exp(-1), 8);
  });

  it("rejects non-positive resistance, non-positive capacitance, or negative time", () => {
    const bad = calculateRcCircuit({
      resistanceOhms: 0,
      capacitanceFarads: -0.01,
      sourceVoltageVolts: 5,
      elapsedTimeSeconds: -2,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
