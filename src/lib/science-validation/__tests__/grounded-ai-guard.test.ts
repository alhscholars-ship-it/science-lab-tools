import { describe, expect, it } from "vitest";
import { buildGroundedScienceSummary } from "../grounded-ai-guard";

describe("buildGroundedScienceSummary", () => {
  it("allows grounded response when calculation engine verified the result", () => {
    const res = buildGroundedScienceSummary({
      engineOk: true,
      formula: "v = sqrt(G * M / r)",
      reference: "Newtonian Gravitation",
      limitations: ["Assumes circular orbit and negligible atmospheric drag"],
      summaryText: "Orbital speed decreases as orbital radius increases.",
    });

    expect(res.ok).toBe(true);
    expect(res.verifiedCalculationsUsed).toBe(true);
    expect(res.formula).toBe("v = sqrt(G * M / r)");
    expect(res.errors).toHaveLength(0);
  });

  it("blocks verified claim when engineOk is false", () => {
    const res = buildGroundedScienceSummary({
      engineOk: false,
      formula: "P = (n * R * T) / V",
      reference: "Ideal Gas Law",
      limitations: [],
      summaryText: "Pressure estimate",
    });

    expect(res.ok).toBe(false);
    expect(res.verifiedCalculationsUsed).toBe(false);
    expect(res.errors.length).toBeGreaterThan(0);
  });
});
