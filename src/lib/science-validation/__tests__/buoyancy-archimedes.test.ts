import { describe, expect, it } from "vitest";
import { calculateBuoyancyArchimedes } from "../buoyancy-archimedes";

describe("calculateBuoyancyArchimedes", () => {
  it("computes buoyant force, apparent weight, and floating/sinking states", () => {
    const floatingBlock = calculateBuoyancyArchimedes({
      fluidDensityKgPerM3: 1000,
      submergedVolumeCubicMeters: 0.006,
      gravityMetersPerSec2: 10,
      objectMassKg: 6,
      totalObjectVolumeCubicMeters: 0.01,
    });

    expect(floatingBlock.ok).toBe(true);
    expect(floatingBlock.buoyantForceNewtons).toBeCloseTo(60, 10);
    expect(floatingBlock.apparentWeightNewtons).toBeCloseTo(0, 10);
    expect(floatingBlock.objectDensityKgPerM3).toBeCloseTo(600, 10);
    expect(floatingBlock.equilibriumSubmergedFraction).toBeCloseTo(0.6, 10);
    expect(floatingBlock.buoyancyState).toBe("floats");

    const sinkingBlock = calculateBuoyancyArchimedes({
      fluidDensityKgPerM3: 1000,
      submergedVolumeCubicMeters: 0.01,
      gravityMetersPerSec2: 10,
      objectMassKg: 25,
      totalObjectVolumeCubicMeters: 0.01,
    });
    expect(sinkingBlock.buoyancyState).toBe("sinks");
    expect(sinkingBlock.apparentWeightNewtons).toBeCloseTo(150, 10);
  });

  it("rejects non-positive fluid density or submerged volume exceeding total volume", () => {
    const bad = calculateBuoyancyArchimedes({
      fluidDensityKgPerM3: 0,
      submergedVolumeCubicMeters: 0.02,
      totalObjectVolumeCubicMeters: 0.01,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
