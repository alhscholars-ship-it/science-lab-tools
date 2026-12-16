import { describe, expect, it } from "vitest";
import {
  calculateFaradayFluxEmf,
  calculateSelfInductanceEmf,
} from "../faraday-induction";

describe("faraday-induction", () => {
  it("computes flux-induced EMF and self-induced EMF for valid intervals", () => {
    const fluxRes = calculateFaradayFluxEmf({
      initialFluxWeber: 0.2,
      finalFluxWeber: 0.8,
      timeIntervalSeconds: 0.5,
      turnsCount: 25,
    });
    expect(fluxRes.ok).toBe(true);
    expect(fluxRes.fluxChangeWeber).toBeCloseTo(0.6, 10);
    expect(fluxRes.inducedEmfVolts).toBeCloseTo(30, 10);

    const indRes = calculateSelfInductanceEmf({
      inductanceHenries: 0.04,
      currentChangeAmperes: -5,
      timeIntervalSeconds: 0.02,
    });
    expect(indRes.ok).toBe(true);
    expect(indRes.inducedEmfVolts).toBeCloseTo(10, 10);
  });

  it("rejects zero/negative time interval or non-integer turns", () => {
    const badFlux = calculateFaradayFluxEmf({
      initialFluxWeber: 0,
      finalFluxWeber: 1,
      timeIntervalSeconds: 0,
      turnsCount: 2.5,
    });
    expect(badFlux.ok).toBe(false);
    expect(badFlux.errors.length).toBeGreaterThanOrEqual(2);

    expect(
      calculateSelfInductanceEmf({
        inductanceHenries: 0.1,
        currentChangeAmperes: 2,
        timeIntervalSeconds: -0.1,
      }).ok
    ).toBe(false);
  });
});
