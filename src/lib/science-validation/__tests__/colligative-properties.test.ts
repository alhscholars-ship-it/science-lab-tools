import { describe, expect, it } from "vitest";
import { calculateColligativeProperties } from "../colligative-properties";

describe("calculateColligativeProperties", () => {
  it("computes boiling-point elevation, freezing-point depression, and shifted points", () => {
    const res = calculateColligativeProperties({
      molalityMolPerKg: 0.5,
      vantHoffFactorI: 2,
      ebullioscopicConstantKb: 0.512,
      cryoscopicConstantKf: 1.86,
      pureBoilingPointK: 373.15,
      pureFreezingPointK: 273.15,
    });

    expect(res.ok).toBe(true);
    expect(res.boilingPointElevationK).toBeCloseTo(0.512, 10);
    expect(res.freezingPointDepressionK).toBeCloseTo(1.86, 10);
    expect(res.elevatedBoilingPointK).toBeCloseTo(373.662, 10);
    expect(res.depressedFreezingPointK).toBeCloseTo(271.29, 10);
  });

  it("rejects negative molality or non-positive van 't Hoff factor", () => {
    const bad = calculateColligativeProperties({
      molalityMolPerKg: -0.2,
      vantHoffFactorI: 0,
    });

    expect(bad.ok).toBe(false);
    expect(bad.errors.length).toBeGreaterThanOrEqual(2);
  });
});
