import { describe, expect, it } from "vitest";
import { calculateLorentzForce } from "../lorentz-force";

describe("calculateLorentzForce", () => {
  it("computes magnetic Lorentz force, cyclotron radius, and cyclotron frequency", () => {
    const res = calculateLorentzForce({
      chargeCoulombs: -1.602176634e-19,
      speedMetersPerSec: 2e6,
      magneticFieldTesla: 0.5,
      angleBetweenVAndB: 90,
      angleUnit: "deg",
      particleMassKg: 9.1093837015e-31,
    });

    expect(res.ok).toBe(true);
    expect(res.magneticForceNewtons!).toBeCloseTo(
      1.602176634e-19 * 2e6 * 0.5,
      30
    );
    expect(res.cyclotronRadiusMeters!).toBeGreaterThan(0);
    expect(res.cyclotronFrequencyHz!).toBeGreaterThan(1e10);
  });

  it("rejects negative speed, negative magnetic field, or non-positive mass", () => {
    const bad = calculateLorentzForce({
      chargeCoulombs: 1.6e-19,
      speedMetersPerSec: -10,
      magneticFieldTesla: -0.2,
      particleMassKg: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
