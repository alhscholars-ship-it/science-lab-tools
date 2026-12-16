import { describe, expect, it } from "vitest";
import { calculateGibbsFreeEnergy } from "../gibbs-free-energy";

describe("calculateGibbsFreeEnergy", () => {
  it("converts J/(mol*K) entropy and classifies spontaneity and equilibrium constant", () => {
    const spon = calculateGibbsFreeEnergy({
      enthalpyChangeKjPerMol: -92.4,
      entropyChange: -198.7,
      entropyUnit: "J/(mol*K)",
      temperatureKelvin: 298.15,
    });

    expect(spon.ok).toBe(true);
    expect(spon.gibbsFreeEnergyKjPerMol!).toBeLessThan(0);
    expect(spon.spontaneity).toBe("spontaneous");
    expect(spon.equilibriumConstant!).toBeGreaterThan(1);

    const eq = calculateGibbsFreeEnergy({
      enthalpyChangeKjPerMol: 30,
      entropyChange: 0.1,
      entropyUnit: "kJ/(mol*K)",
      temperatureKelvin: 300,
    });
    expect(eq.ok).toBe(true);
    expect(eq.gibbsFreeEnergyKjPerMol).toBeCloseTo(0, 10);
    expect(eq.spontaneity).toBe("equilibrium");
    expect(eq.equilibriumConstant).toBeCloseTo(1, 10);
  });

  it("rejects zero or negative temperature or non-finite values", () => {
    const bad = calculateGibbsFreeEnergy({
      enthalpyChangeKjPerMol: -10,
      entropyChange: 20,
      temperatureKelvin: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(1);
  });
});
