import { describe, expect, it } from "vitest";
import {
  calculateCalorimetryHeat,
  calculateThermalEquilibrium,
} from "../calorimetry";

describe("calorimetry", () => {
  it("computes sensible + latent heat and two-body equilibrium temperature", () => {
    const heat = calculateCalorimetryHeat({
      massKg: 0.5,
      specificHeatJPerKgK: 4184,
      initialTemperatureK: 293.15,
      finalTemperatureK: 373.15,
      latentHeatJPerKg: 2260000,
    });
    expect(heat.ok).toBe(true);
    expect(heat.sensibleHeatJoules).toBeCloseTo(167360, 6);
    expect(heat.latentHeatJoules).toBeCloseTo(1130000, 6);
    expect(heat.totalHeatJoules).toBeCloseTo(1297360, 6);

    const eq = calculateThermalEquilibrium({
      mass1Kg: 1,
      specificHeat1JPerKgK: 4184,
      initialTemp1K: 300,
      mass2Kg: 1,
      specificHeat2JPerKgK: 4184,
      initialTemp2K: 360,
    });
    expect(eq.ok).toBe(true);
    expect(eq.equilibriumTemperatureK).toBeCloseTo(330, 10);
    expect(eq.heatTransferredJoules).toBeCloseTo(125520, 6);
  });

  it("rejects non-positive mass, specific heat, or absolute temperatures", () => {
    expect(
      calculateCalorimetryHeat({
        massKg: 0,
        specificHeatJPerKgK: 4184,
        initialTemperatureK: 0,
        finalTemperatureK: 300,
      }).ok
    ).toBe(false);

    expect(
      calculateThermalEquilibrium({
        mass1Kg: -1,
        specificHeat1JPerKgK: 4000,
        initialTemp1K: 300,
        mass2Kg: 1,
        specificHeat2JPerKgK: 4000,
        initialTemp2K: 350,
      }).ok
    ).toBe(false);
  });
});
