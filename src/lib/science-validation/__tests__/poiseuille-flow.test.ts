import { describe, expect, it } from "vitest";
import { calculatePoiseuilleFlow } from "../poiseuille-flow";

describe("calculatePoiseuilleFlow", () => {
  it("computes hydraulic resistance and volumetric flow rate for laminar pipe flow", () => {
    const res = calculatePoiseuilleFlow({
      innerRadiusMeters: 0.01,
      pipeLengthMeters: 2,
      dynamicViscosityPaS: 0.001,
      pressureDropPa: 100,
    });

    expect(res.ok).toBe(true);
    expect(res.hydraulicResistancePaSM3!).toBeGreaterThan(0);
    expect(res.volumetricFlowRateM3PerSec!).toBeCloseTo(
      (Math.PI * Math.pow(0.01, 4) * 100) / (8 * 0.001 * 2),
      14
    );
  });

  it("rejects zero radius/length/viscosity or negative pressure drop", () => {
    const bad = calculatePoiseuilleFlow({
      innerRadiusMeters: 0,
      pipeLengthMeters: 1,
      dynamicViscosityPaS: 0.001,
      pressureDropPa: -10,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
