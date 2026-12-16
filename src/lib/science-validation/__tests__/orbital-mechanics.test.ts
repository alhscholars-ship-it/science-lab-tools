import { describe, expect, it } from "vitest";
import { calculateCircularOrbit } from "../orbital-mechanics";

describe("calculateCircularOrbit", () => {
  it("computes approximate LEO speed and period for Earth-like central mass", () => {
    const earthMass = 5.972e24;
    const leoRadius = 6.771e6;
    const res = calculateCircularOrbit({
      centralMassKg: earthMass,
      orbitalRadiusMeters: leoRadius,
    });

    expect(res.ok).toBe(true);
    expect(res.circularSpeedMetersPerSec).not.toBeNull();
    expect(res.orbitalPeriodSeconds).not.toBeNull();
    expect(res.circularSpeedMetersPerSec!).toBeGreaterThan(7600);
    expect(res.circularSpeedMetersPerSec!).toBeLessThan(7750);
    expect(res.orbitalPeriodSeconds!).toBeGreaterThan(5500);
    expect(res.orbitalPeriodSeconds!).toBeLessThan(5600);
  });

  it("rejects zero or negative mass and radius", () => {
    const res = calculateCircularOrbit({
      centralMassKg: 0,
      orbitalRadiusMeters: -100,
    });

    expect(res.ok).toBe(false);
    expect(res.errors.length).toBe(3);
  });
});
