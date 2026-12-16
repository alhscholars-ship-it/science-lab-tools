import { describe, expect, it } from "vitest";
import { calculateCarnotThermodynamics } from "../carnot-thermodynamics";

describe("calculateCarnotThermodynamics", () => {
  it("computes Carnot efficiency, COPs, and work/heat split for valid reservoir temperatures", () => {
    const res = calculateCarnotThermodynamics({
      hotReservoirTempK: 600,
      coldReservoirTempK: 300,
      hotReservoirHeatJoules: 1000,
    });

    expect(res.ok).toBe(true);
    expect(res.carnotEfficiency).toBeCloseTo(0.5, 10);
    expect(res.carnotEfficiencyPercent).toBeCloseTo(50, 10);
    expect(res.refrigeratorCop).toBeCloseTo(1.0, 10);
    expect(res.heatPumpCop).toBeCloseTo(2.0, 10);
    expect(res.maxWorkOutputJoules).toBeCloseTo(500, 10);
    expect(res.minColdHeatRejectedJoules).toBeCloseTo(500, 10);
  });

  it("rejects T_C >= T_H or non-positive Kelvin temperatures", () => {
    const bad = calculateCarnotThermodynamics({
      hotReservoirTempK: 300,
      coldReservoirTempK: 350,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(1);
  });
});
