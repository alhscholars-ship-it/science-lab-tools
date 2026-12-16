import { describe, expect, it } from "vitest";
import { calculateFirstOrderKinetics } from "../first-order-kinetics";

describe("calculateFirstOrderKinetics", () => {
  it("computes remaining concentration, half-life, and fraction remaining", () => {
    const k = Math.LN2 / 10;
    const res = calculateFirstOrderKinetics({
      initialConcentration: 0.5,
      rateConstantPerSec: k,
      elapsedTimeSeconds: 10,
      concentrationUnit: "mol/L",
    });

    expect(res.ok).toBe(true);
    expect(res.halfLifeSeconds).toBeCloseTo(10, 10);
    expect(res.fractionRemaining).toBeCloseTo(0.5, 10);
    expect(res.remainingConcentration).toBeCloseTo(0.25, 10);
  });

  it("rejects non-positive concentration or rate constant", () => {
    const bad = calculateFirstOrderKinetics({
      initialConcentration: 0,
      rateConstantPerSec: -0.05,
      elapsedTimeSeconds: -1,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
