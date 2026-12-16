import { describe, expect, it } from "vitest";
import { calculateReynoldsNumber } from "../reynolds-number";

describe("calculateReynoldsNumber", () => {
  it("classifies laminar flow accurately", () => {
    const res = calculateReynoldsNumber({
      fluidDensityKgPerM3: 1000,
      flowVelocityMetersPerSec: 0.05,
      characteristicLengthMeters: 0.02,
      dynamicViscosityPaSec: 0.001,
    });

    expect(res.ok).toBe(true);
    expect(res.reynoldsNumber).toBeCloseTo(1000, 8);
    expect(res.flowRegime).toBe("laminar");
  });

  it("classifies turbulent flow and rejects non-positive viscosity or length", () => {
    const turb = calculateReynoldsNumber({
      fluidDensityKgPerM3: 1000,
      flowVelocityMetersPerSec: 2,
      characteristicLengthMeters: 0.05,
      dynamicViscosityPaSec: 0.001,
    });
    expect(turb.ok).toBe(true);
    expect(turb.reynoldsNumber).toBeCloseTo(100000, 6);
    expect(turb.flowRegime).toBe("turbulent");

    const bad = calculateReynoldsNumber({
      fluidDensityKgPerM3: 1000,
      flowVelocityMetersPerSec: 1,
      characteristicLengthMeters: 0,
      dynamicViscosityPaSec: -0.001,
    });
    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
