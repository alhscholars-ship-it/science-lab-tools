import { describe, expect, it } from "vitest";
import { calculateBeerLambert } from "../beer-lambert";

describe("calculateBeerLambert", () => {
  it("computes absorbance and transmittance fraction for valid inputs", () => {
    const res = calculateBeerLambert({
      molarAbsorptivity: 1500,
      pathLengthCm: 1,
      molarConcentration: 0.0002,
    });

    expect(res.ok).toBe(true);
    expect(res.absorbance).toBeCloseTo(0.3, 10);
    expect(res.transmittanceFraction!).toBeGreaterThan(0.49);
    expect(res.transmittanceFraction!).toBeLessThan(0.51);
  });

  it("rejects non-positive absorptivity/path length or negative concentration", () => {
    const bad = calculateBeerLambert({
      molarAbsorptivity: 0,
      pathLengthCm: -1,
      molarConcentration: -0.01,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
