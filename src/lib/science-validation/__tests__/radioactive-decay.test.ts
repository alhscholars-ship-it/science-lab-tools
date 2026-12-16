import { describe, expect, it } from "vitest";
import { calculateRadioactiveDecay } from "../radioactive-decay";

describe("calculateRadioactiveDecay", () => {
  it("halves remaining amount after one half-life", () => {
    const res = calculateRadioactiveDecay({
      initialAmount: 100,
      halfLifeSeconds: 3600,
      elapsedTimeSeconds: 3600,
      unit: "g",
    });

    expect(res.ok).toBe(true);
    expect(res.remainingAmount).toBeCloseTo(50, 8);
    expect(res.fractionRemaining).toBeCloseTo(0.5, 8);
  });

  it("rejects non-positive half-life or negative elapsed time", () => {
    const res = calculateRadioactiveDecay({
      initialAmount: 100,
      halfLifeSeconds: 0,
      elapsedTimeSeconds: -10,
    });

    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThanOrEqual(2);
  });
});
