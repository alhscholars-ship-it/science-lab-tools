import { describe, expect, it } from "vitest";
import { calculateDoubleSlitInterference } from "../double-slit-interference";

describe("calculateDoubleSlitInterference", () => {
  it("computes fringe spacing, fringe angle, and screen offset for valid geometry", () => {
    const res = calculateDoubleSlitInterference({
      wavelengthMeters: 5e-7,
      slitSeparationMeters: 1e-4,
      screenDistanceMeters: 2,
      fringeOrder: 1,
    });

    expect(res.ok).toBe(true);
    expect(res.fringeSpacingMeters).toBeCloseTo(0.01, 10);
    expect(res.fringeAngleRadians!).toBeCloseTo(Math.asin(0.005), 10);
    expect(res.fringeOffsetMeters!).toBeCloseTo(
      2 * Math.tan(Math.asin(0.005)),
      10
    );
  });

  it("rejects non-integer order, non-positive lengths, or |m*lambda/d| > 1", () => {
    const bad = calculateDoubleSlitInterference({
      wavelengthMeters: 6e-7,
      slitSeparationMeters: 5e-7,
      screenDistanceMeters: 0,
      fringeOrder: 1.5,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
