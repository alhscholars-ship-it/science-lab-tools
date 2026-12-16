import { describe, expect, it } from "vitest";
import { calculateIdealGasPressure } from "../ideal-gas-law";

describe("calculateIdealGasPressure", () => {
  it("computes pressure and molar volume for valid ideal gas state", () => {
    const res = calculateIdealGasPressure({
      moles: 2,
      volumeCubicMeters: 0.05,
      temperatureKelvin: 300,
    });

    expect(res.ok).toBe(true);
    expect(res.molarVolumeM3PerMol).toBeCloseTo(0.025, 10);
    expect(res.pressurePa).toBeCloseTo(
      (2 * 8.314462618 * 300) / 0.05,
      6
    );
  });

  it("rejects zero or negative moles, volume, or temperature", () => {
    const bad = calculateIdealGasPressure({
      moles: 0,
      volumeCubicMeters: -0.01,
      temperatureKelvin: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
