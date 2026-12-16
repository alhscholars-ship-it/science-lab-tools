import { describe, expect, it } from "vitest";
import { calculateBraggLatticeSpacing } from "../braggs-law";

describe("calculateBraggLatticeSpacing", () => {
  it("computes interplanar spacing d for valid X-ray diffraction parameters", () => {
    const res = calculateBraggLatticeSpacing({
      diffractionOrder: 1,
      wavelengthMeters: 1.54e-10,
      glancingAngle: 30,
      angleUnit: "deg",
    });

    expect(res.ok).toBe(true);
    expect(res.latticeSpacingMeters).toBeCloseTo(1.54e-10, 18);
  });

  it("rejects non-integer order, zero angle, or non-positive wavelength", () => {
    const bad = calculateBraggLatticeSpacing({
      diffractionOrder: 1.5,
      wavelengthMeters: 0,
      glancingAngle: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
