import { describe, expect, it } from "vitest";
import { calculateRlcResonance } from "../rlc-resonance";

describe("calculateRlcResonance", () => {
  it("computes resonant frequency, angular frequency, and Q factor", () => {
    const res = calculateRlcResonance({
      inductanceHenries: 0.1,
      capacitanceFarads: 1e-6,
      resistanceOhms: 50,
    });

    expect(res.ok).toBe(true);
    expect(res.angularFrequencyRadPerSec!).toBeCloseTo(1 / Math.sqrt(1e-7), 4);
    expect(res.resonantFrequencyHz!).toBeGreaterThan(500);
    expect(res.qualityFactor!).toBeCloseTo((1 / 50) * Math.sqrt(1e5), 6);
  });

  it("rejects zero or negative L, C, or R values", () => {
    const bad = calculateRlcResonance({
      inductanceHenries: 0,
      capacitanceFarads: -1e-6,
      resistanceOhms: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(4);
  });
});
