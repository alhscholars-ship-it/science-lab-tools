import { describe, expect, it } from "vitest";
import { calculateBrewsterAndCriticalAngle } from "../brewster-critical-angle";

describe("calculateBrewsterAndCriticalAngle", () => {
  it("computes Brewster angle and critical angle when n_1 > n_2", () => {
    const glassToAir = calculateBrewsterAndCriticalAngle({
      incidentRefractiveIndex: 1.5,
      refractedRefractiveIndex: 1.0,
    });

    expect(glassToAir.ok).toBe(true);
    expect(glassToAir.totalInternalReflectionPossible).toBe(true);
    expect(glassToAir.brewsterAngleDegrees!).toBeCloseTo(
      (Math.atan(1 / 1.5) * 180) / Math.PI,
      8
    );
    expect(glassToAir.criticalAngleDegrees!).toBeCloseTo(
      (Math.asin(1 / 1.5) * 180) / Math.PI,
      8
    );

    const airToGlass = calculateBrewsterAndCriticalAngle({
      incidentRefractiveIndex: 1.0,
      refractedRefractiveIndex: 1.5,
    });
    expect(airToGlass.ok).toBe(true);
    expect(airToGlass.totalInternalReflectionPossible).toBe(false);
    expect(airToGlass.criticalAngleRadians).toBeNull();
  });

  it("rejects zero or negative refractive indices", () => {
    const bad = calculateBrewsterAndCriticalAngle({
      incidentRefractiveIndex: 0,
      refractedRefractiveIndex: -1.33,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
