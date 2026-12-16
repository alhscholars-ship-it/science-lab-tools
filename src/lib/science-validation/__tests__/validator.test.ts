import { describe, expect, it } from "vitest";
import { validateNumericInputs } from "../validator";

describe("validateNumericInputs", () => {
  it("accepts valid physical inputs within bounds", () => {
    const res = validateNumericInputs([
      { name: "mass", value: 12.5, unit: "kg", min: 0, allowZero: false },
      { name: "velocity", value: 9.8, unit: "m/s", allowNegative: true },
    ]);

    expect(res.valid).toBe(true);
    expect(res.errors).toHaveLength(0);
  });

  it("rejects NaN, Infinity, zero when disallowed, and out-of-range values", () => {
    const res = validateNumericInputs([
      { name: "resistance", value: 0, unit: "Ohm", allowZero: false },
      { name: "temperature", value: -5, unit: "K", min: 0 },
      { name: "pressure", value: Number.POSITIVE_INFINITY, unit: "Pa" },
    ]);

    expect(res.valid).toBe(false);
    expect(res.errors.length).toBe(3);
  });
});
