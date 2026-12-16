import { describe, expect, it } from "vitest";
import { calculateIdealGasPressure } from "../gas-law";

describe("calculateIdealGasPressure", () => {
  it("computes pressure in Pa and kPa for valid inputs", () => {
    const res = calculateIdealGasPressure({
      moles: 1,
      temperatureKelvin: 273.15,
      volumeCubicMeters: 0.022414,
    });

    expect(res.ok).toBe(true);
    expect(res.pressurePascals).not.toBeNull();
    expect(res.pressureKilopascals).not.toBeNull();
    expect(res.pressureKilopascals!).toBeGreaterThan(100);
    expect(res.pressureKilopascals!).toBeLessThan(103);
  });

  it("rejects zero Kelvin temperature or non-positive volume", () => {
    const res = calculateIdealGasPressure({
      moles: 1,
      temperatureKelvin: 0,
      volumeCubicMeters: -0.01,
    });

    expect(res.ok).toBe(false);
    expect(res.errors.length).toBe(3);
  });
});
