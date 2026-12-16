import { describe, expect, it } from "vitest";
import { calculateBlackbodyRadiation } from "../blackbody-radiation";

describe("calculateBlackbodyRadiation", () => {
  it("computes radiant exitance, total radiated power, and Wien peak wavelength", () => {
    const res = calculateBlackbodyRadiation({
      temperatureKelvin: 5778,
      surfaceAreaSquareMeters: 1,
      emissivity: 1,
    });

    expect(res.ok).toBe(true);
    expect(res.radiantExitanceWPerM2!).toBeGreaterThan(6.3e7);
    expect(res.radiantExitanceWPerM2!).toBeLessThan(6.4e7);
    expect(res.radiatedPowerWatts).toBeCloseTo(res.radiantExitanceWPerM2!, 6);
    expect(res.peakWavelengthMeters!).toBeGreaterThan(4.9e-7);
    expect(res.peakWavelengthMeters!).toBeLessThan(5.1e-7);
  });

  it("rejects non-positive temperature, zero area, or out-of-range emissivity", () => {
    const bad = calculateBlackbodyRadiation({
      temperatureKelvin: 0,
      surfaceAreaSquareMeters: 0,
      emissivity: 1.5,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
