import { describe, expect, it } from "vitest";
import { calculateVanDerWaalsPressure } from "../van-der-waals";

describe("calculateVanDerWaalsPressure", () => {
  it("reduces to ideal gas pressure when a = 0 and b = 0, and applies corrections otherwise", () => {
    const ideal = calculateVanDerWaalsPressure({
      moles: 1,
      volumeCubicMeters: 0.025,
      temperatureKelvin: 300,
      attractionCoeffA: 0,
      covolumeCoeffB: 0,
    });
    expect(ideal.ok).toBe(true);
    expect(ideal.pressurePa).toBeCloseTo(ideal.idealPressurePa!, 8);

    const realGas = calculateVanDerWaalsPressure({
      moles: 1,
      volumeCubicMeters: 0.025,
      temperatureKelvin: 300,
      attractionCoeffA: 0.138,
      covolumeCoeffB: 3.18e-5,
    });
    expect(realGas.ok).toBe(true);
    expect(realGas.excludedVolumeM3).toBeCloseTo(3.18e-5, 10);
    expect(realGas.pressurePa!).toBeGreaterThan(0);
  });

  it("rejects volume less than or equal to excluded volume or non-positive T", () => {
    const bad = calculateVanDerWaalsPressure({
      moles: 2,
      volumeCubicMeters: 0.001,
      temperatureKelvin: 0,
      attractionCoeffA: 0.1,
      covolumeCoeffB: 0.001,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
