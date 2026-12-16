import { describe, expect, it } from "vitest";
import { calculateThermalExpansion } from "../thermal-expansion";

describe("calculateThermalExpansion", () => {
  it("computes linear expansion, volumetric expansion, and constrained stress", () => {
    const res = calculateThermalExpansion({
      initialLengthMeters: 2,
      linearExpansionCoeffPerK: 1.2e-5,
      temperatureChangeKelvin: 50,
      initialVolumeCubicMeters: 0.01,
      youngsModulusPa: 2e11,
    });

    expect(res.ok).toBe(true);
    expect(res.deltaLengthMeters).toBeCloseTo(0.0012, 12);
    expect(res.finalLengthMeters).toBeCloseTo(2.0012, 12);
    expect(res.deltaVolumeCubicMeters).toBeCloseTo(3 * 1.2e-5 * 0.01 * 50, 14);
    expect(res.constrainedThermalStressPa).toBeCloseTo(1.2e8, 4);
  });

  it("rejects zero/negative initial length or negative expansion coefficient", () => {
    const bad = calculateThermalExpansion({
      initialLengthMeters: 0,
      linearExpansionCoeffPerK: -1e-5,
      temperatureChangeKelvin: 20,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
