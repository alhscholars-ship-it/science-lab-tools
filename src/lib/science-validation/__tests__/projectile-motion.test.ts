import { describe, expect, it } from "vitest";
import { calculateProjectileMotion } from "../projectile-motion";

describe("calculateProjectileMotion", () => {
  it("computes symmetric level-ground projectile range and max height", () => {
    const res = calculateProjectileMotion({
      launchSpeed: 20,
      launchAngle: 45,
      launchHeight: 0,
      gravityMps2: 10,
    });

    expect(res.ok).toBe(true);
    expect(res.horizontalRangeMeters).toBeCloseTo(40, 6);
    expect(res.maxHeightMeters).toBeCloseTo(10, 6);
    expect(res.flightTimeSeconds).toBeCloseTo(2 * Math.SQRT2, 6);
    expect(res.impactSpeedMetersPerSec).toBeCloseTo(20, 6);
  });

  it("supports non-SI input units and elevated launch height", () => {
    const res = calculateProjectileMotion({
      launchSpeed: 72,
      speedUnit: "km/h",
      launchAngle: 30,
      angleUnit: "deg",
      launchHeight: 500,
      heightUnit: "cm",
      gravityMps2: 9.8,
    });

    expect(res.ok).toBe(true);
    expect(res.flightTimeSeconds!).toBeGreaterThan(2);
    expect(res.horizontalRangeMeters!).toBeGreaterThan(35);
    expect(res.maxHeightMeters!).toBeGreaterThan(10);
  });

  it("rejects out-of-range angles, negative height, or zero speed", () => {
    const res = calculateProjectileMotion({
      launchSpeed: 0,
      launchAngle: 120,
      launchHeight: -2,
    });

    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThanOrEqual(3);
  });
});
