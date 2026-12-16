import { describe, expect, it } from "vitest";
import { calculateHendersonHasselbalchPh } from "../henderson-hasselbalch";

describe("calculateHendersonHasselbalchPh", () => {
  it("equals pKa at equimolar buffer concentrations and shifts for unequal ratios", () => {
    const equimolar = calculateHendersonHasselbalchPh({
      pKa: 4.76,
      conjugateBaseConcentration: 0.1,
      weakAcidConcentration: 0.1,
    });
    expect(equimolar.ok).toBe(true);
    expect(equimolar.baseToAcidRatio).toBeCloseTo(1, 10);
    expect(equimolar.ph).toBeCloseTo(4.76, 10);

    const basicShift = calculateHendersonHasselbalchPh({
      pKa: 4.76,
      conjugateBaseConcentration: 0.2,
      weakAcidConcentration: 0.02,
    });
    expect(basicShift.ok).toBe(true);
    expect(basicShift.baseToAcidRatio).toBeCloseTo(10, 10);
    expect(basicShift.ph).toBeCloseTo(5.76, 10);
  });

  it("rejects zero or negative acid/base concentrations", () => {
    const bad = calculateHendersonHasselbalchPh({
      pKa: 7.2,
      conjugateBaseConcentration: 0,
      weakAcidConcentration: -0.05,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
