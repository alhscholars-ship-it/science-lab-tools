import { describe, expect, it } from "vitest";
import { calculateSpecialRelativity } from "../special-relativity";

describe("calculateSpecialRelativity", () => {
  it("computes Lorentz factor, time dilation, length contraction, and relativistic energy at 0.6c", () => {
    const c = 299792458;
    const res = calculateSpecialRelativity({
      velocityMetersPerSec: 0.6 * c,
      properTimeSeconds: 10,
      properLengthMeters: 100,
      restMassKg: 1,
    });

    expect(res.ok).toBe(true);
    expect(res.betaVelocityRatio).toBeCloseTo(0.6, 12);
    expect(res.lorentzFactorGamma).toBeCloseTo(1.25, 10);
    expect(res.dilatedTimeSeconds).toBeCloseTo(12.5, 10);
    expect(res.contractedLengthMeters).toBeCloseTo(80, 10);
    expect(res.kineticEnergyJoules!).toBeCloseTo(0.25 * c * c, 0);
  });

  it("rejects superluminal or light-speed velocities and negative inputs", () => {
    const bad = calculateSpecialRelativity({
      velocityMetersPerSec: 299792458,
      properTimeSeconds: -2,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
