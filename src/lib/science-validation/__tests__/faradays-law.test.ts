import { describe, expect, it } from "vitest";
import { calculateInducedEmfMagnitude, calculateMagneticFlux } from "../faradays-law";

describe("faradays-law", () => {
  it("computes magnetic flux and induced EMF magnitude for valid inputs", () => {
    const flux = calculateMagneticFlux({
      magneticFieldTesla: 0.5,
      areaSquareMeters: 0.04,
      angleFromNormal: 60,
      angleUnit: "deg",
    });
    expect(flux.ok).toBe(true);
    expect(flux.magneticFluxWeber).toBeCloseTo(0.01, 10);

    const emf = calculateInducedEmfMagnitude({
      coilTurns: 200,
      deltaFluxWeber: 0.01,
      deltaTimeSeconds: 0.5,
    });
    expect(emf.ok).toBe(true);
    expect(emf.inducedEmfVolts).toBeCloseTo(4, 10);
  });

  it("rejects fractional coil turns, zero time delta, or non-positive area", () => {
    const badFlux = calculateMagneticFlux({
      magneticFieldTesla: 0.5,
      areaSquareMeters: 0,
    });
    expect(badFlux.ok).toBe(false);

    const badEmf = calculateInducedEmfMagnitude({
      coilTurns: 1.5,
      deltaFluxWeber: 0.1,
      deltaTimeSeconds: 0,
    });
    expect(badEmf.ok).toBe(false);
    expect(badEmf.errors.length).toBeGreaterThanOrEqual(2);
  });
});
