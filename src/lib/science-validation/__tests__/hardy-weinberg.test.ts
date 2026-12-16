import { describe, expect, it } from "vitest";
import { calculateHardyWeinberg } from "../hardy-weinberg";

describe("calculateHardyWeinberg", () => {
  it("computes genotype frequencies and expected counts summing to N", () => {
    const res = calculateHardyWeinberg({
      alleleFrequencyP: 0.6,
      populationSize: 1000,
    });

    expect(res.ok).toBe(true);
    expect(res.q).toBeCloseTo(0.4, 10);
    expect(res.expectedHomozygousDominantFreq).toBeCloseTo(0.36, 10);
    expect(res.expectedHeterozygousFreq).toBeCloseTo(0.48, 10);
    expect(res.expectedHomozygousRecessiveFreq).toBeCloseTo(0.16, 10);

    const totalExpected =
      (res.expectedCounts?.homozygousDominant ?? 0) +
      (res.expectedCounts?.heterozygous ?? 0) +
      (res.expectedCounts?.homozygousRecessive ?? 0);
    expect(totalExpected).toBeCloseTo(1000, 8);
  });

  it("rejects out-of-range allele frequency or non-integer population size", () => {
    const bad = calculateHardyWeinberg({
      alleleFrequencyP: 1.2,
      populationSize: 25.5,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
