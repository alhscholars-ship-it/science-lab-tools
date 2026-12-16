import { describe, expect, it } from "vitest";
import { calculatePowerDecibels } from "../signal-decibels";

describe("calculatePowerDecibels", () => {
  it("computes 10 dB for a 10x power ratio and 0 dB for equal power", () => {
    const tenX = calculatePowerDecibels({ signalPowerWatts: 10, referencePowerWatts: 1 });
    expect(tenX.ok).toBe(true);
    expect(tenX.powerRatio).toBeCloseTo(10, 10);
    expect(tenX.decibels).toBeCloseTo(10, 10);

    const equal = calculatePowerDecibels({ signalPowerWatts: 5, referencePowerWatts: 5 });
    expect(equal.ok).toBe(true);
    expect(equal.decibels).toBeCloseTo(0, 10);
  });

  it("rejects zero or negative power values", () => {
    const bad = calculatePowerDecibels({ signalPowerWatts: 0, referencePowerWatts: -2 });
    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(3);
  });
});
