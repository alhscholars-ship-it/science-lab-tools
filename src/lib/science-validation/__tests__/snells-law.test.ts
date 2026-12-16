import { describe, expect, it } from "vitest";
import { calculateSnellsLaw } from "../snells-law";

describe("calculateSnellsLaw", () => {
  it("computes refracted angle from air (n=1) into glass (n=1.5)", () => {
    const res = calculateSnellsLaw({
      refractiveIndex1: 1,
      refractiveIndex2: 1.5,
      incidentAngle: 30,
      angleUnit: "deg",
    });

    expect(res.ok).toBe(true);
    expect(res.totalInternalReflection).toBe(false);
    expect(res.refractedAngleDegrees!).toBeCloseTo(19.47122, 4);
    expect(res.criticalAngleDegrees).toBeNull();
  });

  it("detects total internal reflection and reports critical angle when n1 > n2", () => {
    const res = calculateSnellsLaw({
      refractiveIndex1: 1.5,
      refractiveIndex2: 1.0,
      incidentAngle: 60,
      angleUnit: "deg",
    });

    expect(res.ok).toBe(true);
    expect(res.totalInternalReflection).toBe(true);
    expect(res.refractedAngleDegrees).toBeNull();
    expect(res.criticalAngleDegrees!).toBeCloseTo(41.81031, 4);
  });
});
