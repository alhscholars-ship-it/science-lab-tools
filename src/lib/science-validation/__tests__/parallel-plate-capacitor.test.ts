import { describe, expect, it } from "vitest";
import { calculateParallelPlateCapacitor } from "../parallel-plate-capacitor";

describe("calculateParallelPlateCapacitor", () => {
  it("computes capacitance, charge, stored energy, and electric field", () => {
    const res = calculateParallelPlateCapacitor({
      plateAreaSquareMeters: 0.01,
      plateSeparationMeters: 0.001,
      voltageVolts: 12,
      relativePermittivity: 2,
    });

    expect(res.ok).toBe(true);
    expect(res.capacitanceFarads!).toBeCloseTo(2 * 8.8541878128e-11, 18);
    expect(res.storedChargeCoulombs!).toBeCloseTo(res.capacitanceFarads! * 12, 16);
    expect(res.storedEnergyJoules!).toBeCloseTo(
      0.5 * res.capacitanceFarads! * 144,
      15
    );
    expect(res.uniformFieldVoltsPerMeter).toBeCloseTo(12000, 6);
  });

  it("rejects zero area/separation or relative permittivity below 1", () => {
    const bad = calculateParallelPlateCapacitor({
      plateAreaSquareMeters: 0,
      plateSeparationMeters: 0,
      voltageVolts: 5,
      relativePermittivity: 0.5,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
