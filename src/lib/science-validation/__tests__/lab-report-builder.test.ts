import { describe, expect, it } from "vitest";
import { analyzeCsvNumericColumn, listCsvColumns } from "../csv-analyzer";
import { buildLabReportSummary } from "../lab-report-builder";

describe("listCsvColumns and buildLabReportSummary", () => {
  const csv = [
    "trial,mass_g,temp_c",
    "1,10.1,25.0",
    "2,10.3,25.2",
    "3,9.9,24.8",
  ].join("\n");

  it("lists CSV headers and row counts cleanly", () => {
    const headers = listCsvColumns(csv);
    expect(headers.ok).toBe(true);
    expect(headers.columns).toEqual(["trial", "mass_g", "temp_c"]);
    expect(headers.rowCount).toBe(3);
  });

  it("builds markdown and structured sections from valid column analysis", () => {
    const analysis = analyzeCsvNumericColumn(csv, 1);
    const report = buildLabReportSummary({
      title: "Pendulum Mass Trials",
      discipline: "Physics",
      objective: "Determine mean sample mass and uncertainty.",
      assumptions: ["Analytical balance calibrated prior to run"],
      limitations: ["Small sample size (n = 3)"],
      analysis,
    });

    expect(report.ok).toBe(true);
    expect(report.sections.metrics.columnName).toBe("mass_g");
    expect(report.sections.metrics.validSampleCount).toBe(3);
    expect(report.sections.limitations).toEqual(["Small sample size (n = 3)"]);
    expect(report.markdown).toContain("## Limitations");
  });
});
