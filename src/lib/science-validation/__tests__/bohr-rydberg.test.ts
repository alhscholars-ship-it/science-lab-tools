import { describe, expect, it } from "vitest";
import { calculateBohrRydbergTransition } from "../bohr-rydberg";

describe("calculateBohrRydbergTransition", () => {
  it("computes Hydrogen Balmer-alpha (n=3 -> n=2) emission wavelength and energy", () => {
    const res = calculateBohrRydbergTransition({
      initialPrincipalN: 3,
      finalPrincipalN: 2,
      atomicNumberZ: 1,
    });

    expect(res.ok).toBe(true);
    expect(res.transitionType).toBe("emission");
    expect(res.photonEnergyEv!).toBeCloseTo(1.8896796, 5);
    expect(res.photonWavelengthMeters!).toBeGreaterThan(6.56e-7);
    expect(res.photonWavelengthMeters!).toBeLessThan(6.57e-7);
  });

  it("rejects equal quantum numbers, non-integer levels, or Z < 1", () => {
    const bad = calculateBohrRydbergTransition({
      initialPrincipalN: 2,
      finalPrincipalN: 2,
      atomicNumberZ: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
