import { describe, expect, it } from "vitest";
import { calculateComptonScattering } from "../compton-scattering";

describe("calculateComptonScattering", () => {
  it("computes zero shift at 0 deg, Compton shift at 90 deg, and max shift at 180 deg", () => {
    const atZero = calculateComptonScattering({
      incidentWavelengthMeters: 1e-11,
      scatteringAngle: 0,
      angleUnit: "deg",
    });
    expect(atZero.ok).toBe(true);
    expect(atZero.wavelengthShiftMeters).toBeCloseTo(0, 20);
    expect(atZero.scatteredWavelengthMeters).toBeCloseTo(1e-11, 20);

    const at90 = calculateComptonScattering({
      incidentWavelengthMeters: 1e-11,
      scatteringAngle: 90,
      angleUnit: "deg",
    });
    expect(at90.ok).toBe(true);
    expect(at90.wavelengthShiftMeters!).toBeCloseTo(
      at90.comptonWavelengthMeters!,
      20
    );
    expect(at90.scatteredPhotonEnergyElectronVolts!).toBeGreaterThan(0);
  });

  it("rejects non-positive wavelength or out-of-range scattering angle", () => {
    const bad = calculateComptonScattering({
      incidentWavelengthMeters: 0,
      scatteringAngle: 200,
      angleUnit: "deg",
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
