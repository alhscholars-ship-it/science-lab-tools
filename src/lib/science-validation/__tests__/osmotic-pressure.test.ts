import { describe, expect, it } from "vitest";
import { calculateOsmoticPressure } from "../osmotic-pressure";

describe("calculateOsmoticPressure", () => {
  it("computes osmotic pressure in Pa and kPa for an aqueous electrolyte", () => {
    const res = calculateOsmoticPressure({
      molarityMolPerL: 0.15,
      temperatureKelvin: 310.15,
      vantHoffFactorI: 2,
    });

    expect(res.ok).toBe(true);
    expect(res.osmoticPressurePa!).toBeCloseTo(
      2 * 150 * 8.314462618 * 310.15,
      4
    );
    expect(res.osmoticPressureKpa!).toBeCloseTo(res.osmoticPressurePa! / 1000, 7);
  });

  it("rejects negative molarity, non-positive temperature, or non-positive i", () => {
    const bad = calculateOsmoticPressure({
      molarityMolPerL: -0.1,
      temperatureKelvin: 0,
      vantHoffFactorI: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
