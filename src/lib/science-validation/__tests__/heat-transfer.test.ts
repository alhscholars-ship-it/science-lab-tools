import { describe, expect, it } from "vitest";
import {
  calculateSensibleHeat,
  calculateSteadyConductionRate,
} from "../heat-transfer";

describe("heat-transfer", () => {
  it("computes sensible heat and steady-state conduction rate accurately", () => {
    const q = calculateSensibleHeat({
      massKg: 2,
      specificHeatJPerKgK: 4184,
      deltaTemperatureK: 15,
    });
    expect(q.ok).toBe(true);
    expect(q.heatJoules).toBeCloseTo(125520, 6);

    const cond = calculateSteadyConductionRate({
      thermalConductivityWPerMK: 0.8,
      areaSquareMeters: 2.5,
      deltaTemperatureK: 20,
      thicknessMeters: 0.05,
    });
    expect(cond.ok).toBe(true);
    expect(cond.heatTransferRateWatts).toBeCloseTo(800, 8);
  });

  it("rejects non-positive mass, conductivity, area, or thickness", () => {
    expect(
      calculateSensibleHeat({
        massKg: 0,
        specificHeatJPerKgK: 4184,
        deltaTemperatureK: 10,
      }).ok
    ).toBe(false);

    expect(
      calculateSteadyConductionRate({
        thermalConductivityWPerMK: 0.5,
        areaSquareMeters: 1,
        deltaTemperatureK: 10,
        thicknessMeters: 0,
      }).ok
    ).toBe(false);
  });
});
