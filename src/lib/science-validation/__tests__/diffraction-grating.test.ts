import { describe, expect, it } from "vitest";
import { calculateDiffractionGrating } from "../diffraction-grating";

describe("calculateDiffractionGrating", () => {
  it("computes grating spacing from lines/mm, principal maximum angle, and max order", () => {
    // 500 lines/mm -> d = 2e-6 m; lambda = 500e-9 m, m = 2 -> sin(theta) = 0.5 -> theta = 30 deg, m_max = 4
    const res = calculateDiffractionGrating({
      wavelengthMeters: 500e-9,
      linesPerMillimeter: 500,
      diffractionOrderM: 2,
      slitWidthMeters: 1e-6,
    });

    expect(res.ok).toBe(true);
    expect(res.effectiveSpacingMeters).toBeCloseTo(2e-6, 12);
    expect(res.maxObservableOrderM).toBe(4);
    expect(res.orderAngleDegrees).toBeCloseTo(30, 8);
    expect(res.firstSingleSlitMinimumDegrees).toBeCloseTo(30, 8);
  });

  it("rejects evanescent orders where m * lambda > d or missing spacing", () => {
    const evanescent = calculateDiffractionGrating({
      wavelengthMeters: 600e-9,
      gratingSpacingMeters: 1e-6,
      diffractionOrderM: 2,
    });
    expect(evanescent.ok).toBe(false);

    const missingSpacing = calculateDiffractionGrating({
      wavelengthMeters: 600e-9,
    });
    expect(missingSpacing.ok).toBe(false);
  });
});
