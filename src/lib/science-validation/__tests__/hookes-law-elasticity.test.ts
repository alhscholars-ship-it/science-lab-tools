import { describe, expect, it } from "vitest";
import { calculateHookesLawAndElasticity } from "../hookes-law-elasticity";

describe("calculateHookesLawAndElasticity", () => {
  it("computes spring restoring force, stored energy, and elastic stress/energy density", () => {
    const res = calculateHookesLawAndElasticity({
      springConstantNPerM: 120,
      displacementMeters: 0.25,
      youngsModulusPa: 2e11,
      strainDimensionless: 0.001,
    });

    expect(res.ok).toBe(true);
    expect(res.restoringForceNewtons).toBeCloseTo(-30, 10);
    expect(res.forceMagnitudeNewtons).toBeCloseTo(30, 10);
    expect(res.springPotentialEnergyJoules).toBeCloseTo(3.75, 10);
    expect(res.tensileStressPa).toBeCloseTo(2e8, 4);
    expect(res.strainEnergyDensityJoulesPerM3).toBeCloseTo(1e5, 4);
  });

  it("rejects negative spring constant or negative Young's modulus", () => {
    const bad = calculateHookesLawAndElasticity({
      springConstantNPerM: -50,
      displacementMeters: 0.1,
      youngsModulusPa: -1e9,
      strainDimensionless: 0.01,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
