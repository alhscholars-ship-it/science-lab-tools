import { describe, expect, it } from "vitest";
import { calculateVolumetricDilution } from "../dilution-series";

describe("calculateVolumetricDilution", () => {
  it("computes diluted concentration, dilution factor, and added solvent volume", () => {
    const res = calculateVolumetricDilution({
      initialConcentration: 2.0,
      initialVolume: 25,
      finalVolume: 100,
    });

    expect(res.ok).toBe(true);
    expect(res.dilutionFactor).toBeCloseTo(4, 10);
    expect(res.finalConcentration).toBeCloseTo(0.5, 10);
    expect(res.addedSolventVolume).toBeCloseTo(75, 10);
  });

  it("rejects final volume smaller than initial volume or non-positive values", () => {
    const bad = calculateVolumetricDilution({
      initialConcentration: 0,
      initialVolume: 50,
      finalVolume: 25,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
