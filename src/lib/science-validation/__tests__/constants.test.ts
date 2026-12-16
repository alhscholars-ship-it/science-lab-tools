import { describe, expect, it } from "vitest";
import { SCIENTIFIC_CONSTANTS } from "../constants";

describe("SCIENTIFIC_CONSTANTS", () => {
  it("exposes exact SI speed of light and finite positive values for all constants", () => {
    expect(SCIENTIFIC_CONSTANTS.speedOfLightInVacuum.value).toBe(299792458);
    for (const constant of Object.values(SCIENTANTS_LIST())) {
      expect(Number.isFinite(constant.value)).toBe(true);
      expect(constant.value).toBeGreaterThan(0);
      expect(constant.unit.length).toBeGreaterThan(0);
    }
  });
});

function SCIENTANTS_LIST() {
  return SCIENTIFIC_CONSTANTS;
}
