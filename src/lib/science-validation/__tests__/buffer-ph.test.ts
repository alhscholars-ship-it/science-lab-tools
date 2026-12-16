import { describe, expect, it } from "vitest";
import { calculateBufferPh } from "../buffer-ph";

describe("calculateBufferPh", () => {
  it("equals pKa when conjugate base and weak acid concentrations are equal", () => {
    const res = calculateBufferPh({
      pKa: 4.76,
      conjugateBaseMolarity: 0.1,
      weakAcidMolarity: 0.1,
    });

    expect(res.ok).toBe(true);
    expect(res.pH).toBeCloseTo(4.76, 8);
    expect(res.pOH).toBeCloseTo(9.24, 8);
    expect(res.baseToAcidRatio).toBeCloseTo(1, 8);
  });

  it("rejects non-positive molarities or out-of-range pKa", () => {
    const res = calculateBufferPh({
      pKa: 16,
      conjugateBaseMolarity: 0,
      weakAcidMolarity: -0.1,
    });

    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThanOrEqual(3);
  });
});
