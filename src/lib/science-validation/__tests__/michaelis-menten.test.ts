import { describe, expect, it } from "vitest";
import { calculateMichaelisMenten } from "../michaelis-menten";

describe("calculateMichaelisMenten", () => {
  it("computes half-maximal velocity when [S] equals Km", () => {
    const res = calculateMichaelisMenten({
      vMax: 120,
      michaelisConstantKm: 5,
      substrateConcentration: 5,
    });

    expect(res.ok).toBe(true);
    expect(res.fractionalSaturation).toBeCloseTo(0.5, 10);
    expect(res.reactionVelocity).toBeCloseTo(60, 10);
  });

  it("rejects non-positive Vmax or Km or negative substrate concentration", () => {
    const bad = calculateMichaelisMenten({
      vMax: 0,
      michaelisConstantKm: -2,
      substrateConcentration: -1,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(4);
  });
});
