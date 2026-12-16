import { describe, expect, it } from "vitest";
import { calculateInclinedPlane } from "../inclined-plane";

describe("calculateInclinedPlane", () => {
  it("computes normal, downslope gravity, friction, and net downslope force", () => {
    const res = calculateInclinedPlane({
      massKg: 10,
      inclineAngle: 30,
      angleUnit: "deg",
      kineticFrictionCoeff: 0.2,
      gravityMPerSec2: 10,
    });

    expect(res.ok).toBe(true);
    expect(res.downslopeGravityNewtons).toBeCloseTo(50, 8);
    expect(res.normalForceNewtons).toBeCloseTo(100 * Math.cos(Math.PI / 6), 8);
    expect(res.kineticFrictionNewtons).toBeCloseTo(20 * Math.cos(Math.PI / 6), 8);
    expect(res.netDownslopeForceNewtons!).toBeLessThan(50);
  });

  it("rejects non-positive mass or negative friction coefficient", () => {
    const bad = calculateInclinedPlane({
      massKg: 0,
      inclineAngle: 25,
      kineticFrictionCoeff: -0.1,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
