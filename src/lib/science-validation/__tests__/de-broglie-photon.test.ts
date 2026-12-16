import { describe, expect, it } from "vitest";
import {
  calculateDeBroglieWavelength,
  calculatePhotonEnergy,
} from "../de-broglie-photon";

describe("de-broglie-photon", () => {
  it("computes photon energy/frequency and de Broglie wavelength for valid inputs", () => {
    const photon = calculatePhotonEnergy({ wavelengthMeters: 5e-7 });
    expect(photon.ok).toBe(true);
    expect(photon.frequencyHz!).toBeGreaterThan(5e14);
    expect(photon.energyElectronVolts!).toBeGreaterThan(2.4);
    expect(photon.energyElectronVolts!).toBeLessThan(2.5);

    const matter = calculateDeBroglieWavelength({
      massKg: 9.1093837015e-31,
      velocityMetersPerSec: 1e6,
    });
    expect(matter.ok).toBe(true);
    expect(matter.wavelengthMeters!).toBeGreaterThan(7e-10);
    expect(matter.wavelengthMeters!).toBeLessThan(8e-10);
  });

  it("rejects zero/negative wavelength or speed at/above light speed", () => {
    expect(calculatePhotonEnergy({ wavelengthMeters: 0 }).ok).toBe(false);
    expect(
      calculateDeBroglieWavelength({
        massKg: 1e-27,
        velocityMetersPerSec: 300000000,
      }).ok
    ).toBe(false);
  });
});
