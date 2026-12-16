import { describe, expect, it } from "vitest";
import { calculateTwoReactantStoichiometry } from "../stoichiometry";

describe("calculateTwoReactantStoichiometry", () => {
  it("identifies limiting reactant, theoretical moles, and product mass", () => {
    const res = calculateTwoReactantStoichiometry({
      reactantAMoles: 2,
      reactantACoeff: 2,
      reactantBMoles: 2,
      reactantBCoeff: 1,
      productCCoeff: 2,
      productMolarMassGramsPerMol: 18.015,
    });

    expect(res.ok).toBe(true);
    expect(res.limitingReactant).toBe("A");
    expect(res.productCMoles).toBeCloseTo(2, 8);
    expect(res.productCMassGrams).toBeCloseTo(36.03, 6);
    expect(res.remainingReactantAMoles).toBeCloseTo(0, 8);
    expect(res.remainingReactantBMoles).toBeCloseTo(1, 8);
  });

  it("rejects non-positive moles or coefficients", () => {
    const res = calculateTwoReactantStoichiometry({
      reactantAMoles: 0,
      reactantACoeff: 1,
      reactantBMoles: -1,
      reactantBCoeff: 0,
      productCCoeff: 1,
    });

    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThanOrEqual(3);
  });
});
