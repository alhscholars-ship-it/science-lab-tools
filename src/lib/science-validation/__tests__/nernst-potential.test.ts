import { describe, expect, it } from "vitest";
import { calculateNernstPotential } from "../nernst-potential";

describe("calculateNernstPotential", () => {
  it("equals standard potential at Q = 1 and shifts down when Q > 1", () => {
    const atUnitQ = calculateNernstPotential({
      standardPotentialVolts: 1.1,
      temperatureKelvin: 298.15,
      electronsTransferred: 2,
      reactionQuotient: 1,
    });
    expect(atUnitQ.ok).toBe(true);
    expect(atUnitQ.cellPotentialVolts).toBeCloseTo(1.1, 10);

    const elevatedQ = calculateNernstPotential({
      standardPotentialVolts: 1.1,
      temperatureKelvin: 298.15,
      electronsTransferred: 2,
      reactionQuotient: 100,
    });
    expect(elevatedQ.ok).toBe(true);
    expect(elevatedQ.cellPotentialVolts!).toBeLessThan(1.1);
  });

  it("rejects non-integer electron count, non-positive temperature, or non-positive Q", () => {
    const bad = calculateNernstPotential({
      standardPotentialVolts: 0.5,
      temperatureKelvin: 0,
      electronsTransferred: 1.5,
      reactionQuotient: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
