import { describe, expect, it } from "vitest";
import { calculateLinearRegression } from "../linear-regression";

describe("calculateLinearRegression", () => {
  it("computes exact slope, intercept, and R^2 for collinear points", () => {
    const res = calculateLinearRegression([
      { x: 1, y: 3 },
      { x: 2, y: 5 },
      { x: 3, y: 7 },
      { x: 4, y: 9 },
    ]);

    expect(res.ok).toBe(true);
    expect(res.slope).toBeCloseTo(2, 10);
    expect(res.intercept).toBeCloseTo(1, 10);
    expect(res.rSquared).toBeCloseTo(1, 10);
  });

  it("rejects constant x values or fewer than 2 points", () => {
    expect(calculateLinearRegression([{ x: 5, y: 2 }]).ok).toBe(false);
    expect(
      calculateLinearRegression([
        { x: 3, y: 1 },
        { x: 3, y: 4 },
      ]).ok
    ).toBe(false);
  });
});
