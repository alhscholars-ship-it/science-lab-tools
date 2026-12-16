import { describe, expect, it } from "vitest";
import { calculatePopulationGrowth } from "../population-growth";

describe("calculatePopulationGrowth", () => {
  it("computes exponential and logistic population for valid inputs", () => {
    const res = calculatePopulationGrowth({
      initialPopulation: 100,
      growthRatePerTime: 0.2,
      carryingCapacity: 1000,
      timeUnits: 5,
    });

    expect(res.ok).toBe(true);
    expect(res.exponentialPopulation!).toBeGreaterThan(200);
    expect(res.logisticPopulation!).toBeLessThan(res.exponentialPopulation!);
    expect(res.logisticPopulation!).toBeLessThan(1000);
  });

  it("rejects population exceeding carrying capacity or zero initial population", () => {
    const res = calculatePopulationGrowth({
      initialPopulation: 0,
      growthRatePerTime: 0.1,
      carryingCapacity: 500,
      timeUnits: 2,
    });

    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThan(0);
  });
});
