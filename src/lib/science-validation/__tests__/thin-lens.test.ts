import { describe, expect, it } from "vitest";
import { calculateThinLens } from "../thin-lens";

describe("calculateThinLens", () => {
  it("computes real inverted image at 2f and virtual upright image inside f", () => {
    const at2f = calculateThinLens({
      focalLengthMeters: 0.25,
      objectDistanceMeters: 0.5,
    });
    expect(at2f.ok).toBe(true);
    expect(at2f.imageDistanceMeters).toBeCloseTo(0.5, 10);
    expect(at2f.magnification).toBeCloseTo(-1, 10);
    expect(at2f.opticalPowerDiopters).toBeCloseTo(4, 10);
    expect(at2f.isVirtualImage).toBe(false);

    const insideF = calculateThinLens({
      focalLengthMeters: 0.2,
      objectDistanceMeters: 0.1,
    });
    expect(insideF.ok).toBe(true);
    expect(insideF.imageDistanceMeters).toBeCloseTo(-0.2, 10);
    expect(insideF.magnification).toBeCloseTo(2, 10);
    expect(insideF.isVirtualImage).toBe(true);
  });

  it("rejects object at focal point, zero focal length, or non-positive object distance", () => {
    expect(
      calculateThinLens({ focalLengthMeters: 0.2, objectDistanceMeters: 0.2 })
        .ok
    ).toBe(false);
    expect(
      calculateThinLens({ focalLengthMeters: 0, objectDistanceMeters: 0.4 }).ok
    ).toBe(false);
    expect(
      calculateThinLens({ focalLengthMeters: 0.2, objectDistanceMeters: -0.1 })
        .ok
    ).toBe(false);
  });
});
