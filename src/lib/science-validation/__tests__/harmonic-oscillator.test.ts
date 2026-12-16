import { describe, expect, it } from "vitest";
import {
  calculateMassSpringOscillator,
  calculateSimplePendulum,
} from "../harmonic-oscillator";

describe("harmonic-oscillator", () => {
  it("computes period, frequency, and angular frequency for pendulum and mass-spring", () => {
    const pend = calculateSimplePendulum({
      lengthMeters: 1,
      gravityMPerSec2: Math.PI * Math.PI,
    });
    expect(pend.ok).toBe(true);
    expect(pend.periodSeconds).toBeCloseTo(2, 8);
    expect(pend.frequencyHz).toBeCloseTo(0.5, 8);
    expect(pend.angularFrequencyRadPerSec).toBeCloseTo(Math.PI, 8);

    const spring = calculateMassSpringOscillator({
      massKg: 4,
      springConstantNPerM: 16,
    });
    expect(spring.ok).toBe(true);
    expect(spring.angularFrequencyRadPerSec).toBeCloseTo(2, 8);
    expect(spring.periodSeconds).toBeCloseTo(Math.PI, 8);
  });

  it("rejects non-positive length, mass, or spring constant", () => {
    expect(calculateSimplePendulum({ lengthMeters: 0 }).ok).toBe(false);
    expect(
      calculateMassSpringOscillator({ massKg: -1, springConstantNPerM: 10 }).ok
    ).toBe(false);
  });
});
