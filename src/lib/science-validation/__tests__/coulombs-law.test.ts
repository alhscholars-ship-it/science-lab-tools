import { describe, expect, it } from "vitest";
import {
  calculateCoulombForce,
  calculatePointChargeElectricField,
} from "../coulombs-law";

describe("coulombs-law", () => {
  it("computes attractive/repulsive force and point-charge field magnitude", () => {
    const force = calculateCoulombForce({
      charge1Coulombs: 2e-6,
      charge2Coulombs: -3e-6,
      separationMeters: 0.1,
    });
    expect(force.ok).toBe(true);
    expect(force.interactionType).toBe("attractive");
    expect(force.forceNewtons!).toBeGreaterThan(5);

    const field = calculatePointChargeElectricField({
      sourceChargeCoulombs: -1e-6,
      distanceMeters: 1,
    });
    expect(field.ok).toBe(true);
    expect(field.fieldMagnitudeNewtonsPerCoulomb!).toBeCloseTo(8987.5517923, 3);
  });

  it("rejects zero or negative separation distance", () => {
    expect(
      calculateCoulombForce({
        charge1Coulombs: 1e-6,
        charge2Coulombs: 1e-6,
        separationMeters: 0,
      }).ok
    ).toBe(false);

    expect(
      calculatePointChargeElectricField({
        sourceChargeCoulombs: 1e-6,
        distanceMeters: -0.5,
      }).ok
    ).toBe(false);
  });
});
