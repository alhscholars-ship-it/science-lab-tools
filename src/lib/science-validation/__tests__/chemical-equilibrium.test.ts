import { describe, expect, it } from "vitest";
import { calculateChemicalEquilibrium } from "../chemical-equilibrium";

describe("calculateChemicalEquilibrium", () => {
  it("computes Q, reaction direction, Gibbs energies, and K_p conversion", () => {
    // N2 + 3 H2 <-> 2 NH3: Q = [NH3]^2 / ([N2] * [H2]^3) = 0.2^2 / (0.5 * 0.5^3) = 0.04 / 0.0625 = 0.64
    const res = calculateChemicalEquilibrium({
      equilibriumConstantK: 6.4,
      temperatureK: 500,
      reactants: [
        { concentrationOrActivity: 0.5, stoichiometricCoefficient: 1 },
        { concentrationOrActivity: 0.5, stoichiometricCoefficient: 3 },
      ],
      products: [
        { concentrationOrActivity: 0.2, stoichiometricCoefficient: 2 },
      ],
      deltaGasMoles: -2,
    });

    expect(res.ok).toBe(true);
    expect(res.reactionQuotientQ).toBeCloseTo(0.64, 10);
    expect(res.quotientToEquilibriumRatio).toBeCloseTo(0.1, 10);
    expect(res.spontaneousDirection).toBe("forward");
    expect(res.instantaneousGibbsEnergyJPerMol!).toBeLessThan(0);
    expect(res.convertedKpFromKc!).toBeCloseTo(
      6.4 * Math.pow(0.08314462618 * 500, -2),
      10
    );
  });

  it("rejects non-positive K, T, concentrations, or empty species lists", () => {
    const bad = calculateChemicalEquilibrium({
      equilibriumConstantK: 0,
      temperatureK: 298.15,
      reactants: [],
      products: [{ concentrationOrActivity: -1, stoichiometricCoefficient: 1 }],
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
