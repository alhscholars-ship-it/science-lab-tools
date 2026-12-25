import { describe, expect, it } from "vitest";
import { analyzeLabTrials, computeReportChecksum } from "../lab-analytics";

describe("analyzeLabTrials", () => {
  it("computes regression, g, and checksum for pendulum trials", async () => {
    const report = analyzeLabTrials(
      [
        { label: "Run 1", independentValue: 0.3, dependentValue: 1.1 },
        { label: "Run 2", independentValue: 0.5, dependentValue: 1.42 },
        { label: "Run 3", independentValue: 0.7, dependentValue: 1.68 },
        { label: "Run 4", independentValue: 0.9, dependentValue: 1.9 },
      ],
      { subject: "Physics" }
    );

    expect(report.count).toBe(4);
    expect(report.regression?.rSquared).toBeGreaterThan(0.99);
    expect(report.meanG).toBeDefined();
    expect(report.percentErrorVsG).toBeLessThan(15);

    const hash = await computeReportChecksum({ count: report.count, meanG: report.meanG });
    expect(hash).toHaveLength(16);
  });
});
