import { describe, expect, it } from "vitest";
import { calculateSampleUncertainty } from "../uncertainty-stats";

describe("calculateSampleUncertainty", () => {
  it("calculates mean, sample std dev, SEM, and relative uncertainty", () => {
    const res = calculateSampleUncertainty([10.0, 10.2, 9.8, 10.1, 9.9]);

    expect(res.ok).toBe(true);
    expect(res.count).toBe(5);
    expect(res.mean).toBeCloseTo(10.0, 6);
    expect(res.sampleStdDev!).toBeGreaterThan(0.1);
    expect(res.standardErrorOfMean!).toBeLessThan(res.sampleStdDev!);
    expect(res.relativeUncertaintyPercent!).toBeGreaterThan(0);
  });

  it("rejects fewer than 2 samples or non-finite values", () => {
    expect(calculateSampleUncertainty([5]).ok).toBe(false);
    expect(calculateSampleUncertainty([5, Number.NaN]).ok).toBe(false);
  });
});
