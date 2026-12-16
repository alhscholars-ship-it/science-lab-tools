import { describe, expect, it } from "vitest";
import { calculateDopplerShift } from "../doppler-shift";

describe("calculateDopplerShift", () => {
  it("increases frequency when source approaches and decreases when receding", () => {
    const approaching = calculateDopplerShift({
      sourceFrequencyHz: 440,
      waveSpeedMetersPerSec: 343,
      sourceSpeedMetersPerSec: 34.3,
      sourceApproachingObserver: true,
    });
    expect(approaching.ok).toBe(true);
    expect(approaching.observedFrequencyHz!).toBeGreaterThan(440);
    expect(approaching.frequencyShiftHz!).toBeGreaterThan(0);

    const receding = calculateDopplerShift({
      sourceFrequencyHz: 440,
      waveSpeedMetersPerSec: 343,
      sourceSpeedMetersPerSec: 34.3,
      sourceApproachingObserver: false,
    });
    expect(receding.ok).toBe(true);
    expect(receding.observedFrequencyHz!).toBeLessThan(440);
    expect(receding.frequencyShiftHz!).toBeLessThan(0);
  });

  it("rejects source or observer speed at or above wave speed", () => {
    const bad = calculateDopplerShift({
      sourceFrequencyHz: 500,
      waveSpeedMetersPerSec: 340,
      sourceSpeedMetersPerSec: 340,
      sourceApproachingObserver: true,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(1);
  });
});
