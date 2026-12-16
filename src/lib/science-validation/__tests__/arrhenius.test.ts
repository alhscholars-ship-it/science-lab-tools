import { describe, expect, it } from "vitest";
import { calculateArrheniusRate } from "../arrhenius";

describe("calculateArrheniusRate", () => {
  it("computes rate constant and increases with higher temperature", () => {
    const cool = calculateArrheniusRate({
      preExponentialFactor: 1e11,
      activationEnergyJoulesPerMol: 50000,
      temperatureKelvin: 298.15,
    });
    const warm = calculateArrheniusRate({
      preExponentialFactor: 1e11,
      activationEnergyJoulesPerMol: 50000,
      temperatureKelvin: 320,
    });

    expect(cool.ok).toBe(true);
    expect(warm.ok).toBe(true);
    expect(cool.rateConstant!).toBeGreaterThan(0);
    expect(warm.rateConstant!).toBeGreaterThan(cool.rateConstant!);
  });

  it("rejects non-positive temperature or negative activation energy", () => {
    const bad = calculateArrheniusRate({
      preExponentialFactor: 1e10,
      activationEnergyJoulesPerMol: -1000,
      temperatureKelvin: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
