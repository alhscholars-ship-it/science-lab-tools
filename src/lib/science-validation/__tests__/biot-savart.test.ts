import { describe, expect, it } from "vitest";
import {
  calculateCircularCoilCenterField,
  calculateStraightWireMagneticField,
} from "../biot-savart";

describe("biot-savart", () => {
  it("computes magnetic flux density for a straight wire and circular coil center", () => {
    const wire = calculateStraightWireMagneticField({
      currentAmperes: 10,
      radialDistanceMeters: 0.02,
    });
    expect(wire.ok).toBe(true);
    expect(wire.magneticFieldTesla!).toBeCloseTo(1e-4, 12);

    const coil = calculateCircularCoilCenterField({
      currentAmperes: 5,
      coilRadiusMeters: 0.1,
      turnsCount: 2,
    });
    expect(coil.ok).toBe(true);
    expect(coil.centerMagneticFieldTesla!).toBeCloseTo(
      (4 * Math.PI * 1e-7 * 2 * 5) / (2 * 0.1),
      14
    );
  });

  it("rejects zero/negative distances or non-integer/sub-1 turn count", () => {
    expect(
      calculateStraightWireMagneticField({
        currentAmperes: 5,
        radialDistanceMeters: 0,
      }).ok
    ).toBe(false);

    const badCoil = calculateCircularCoilCenterField({
      currentAmperes: 5,
      coilRadiusMeters: -0.05,
      turnsCount: 1.5,
    });
    expect(badCoil.ok).toBe(false);
    expect(badCoil.errors.length).toBeGreaterThanOrEqual(2);
  });
});
