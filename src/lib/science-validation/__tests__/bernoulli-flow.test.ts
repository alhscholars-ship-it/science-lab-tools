import { describe, expect, it } from "vitest";
import {
  calculateBernoulliTotalPressure,
  calculateTorricelliEfflux,
} from "../bernoulli-flow";

describe("bernoulli-flow", () => {
  it("computes Torricelli efflux velocity and Bernoulli total pressure", () => {
    const efflux = calculateTorricelliEfflux({
      fluidHeightMeters: 5,
      gravityMPerSec2: 10,
    });
    expect(efflux.ok).toBe(true);
    expect(efflux.effluxVelocityMetersPerSec).toBeCloseTo(10, 8);

    const bernoulli = calculateBernoulliTotalPressure({
      staticPressurePa: 101325,
      fluidDensityKgPerM3: 1000,
      flowVelocityMetersPerSec: 2,
      elevationMeters: 1,
      gravityMPerSec2: 10,
    });
    expect(bernoulli.ok).toBe(true);
    expect(bernoulli.dynamicPressurePa).toBeCloseTo(2000, 8);
    expect(bernoulli.hydrostaticPressurePa).toBeCloseTo(10000, 8);
    expect(bernoulli.totalPressurePa).toBeCloseTo(113325, 6);
  });

  it("rejects non-positive density or negative height", () => {
    expect(
      calculateTorricelliEfflux({ fluidHeightMeters: -1 }).ok
    ).toBe(false);

    expect(
      calculateBernoulliTotalPressure({
        staticPressurePa: 100000,
        fluidDensityKgPerM3: 0,
        flowVelocityMetersPerSec: 3,
        elevationMeters: 0,
      }).ok
    ).toBe(false);
  });
});
