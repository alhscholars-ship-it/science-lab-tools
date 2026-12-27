import { describe, expect, it } from "vitest";
import { computeDataStats, parseTabularData, toApa7Table, toCsv, toLatexTable } from "../formats";

describe("Multi-Format Data Import & Export", () => {
  it("parses Excel/Google Sheets TSV paste and computes exact linear regression", () => {
    const raw = "X\tY\n1\t2\n2\t4\n3\t6\n4\t8";
    const pts = parseTabularData(raw);
    expect(pts).toHaveLength(4);

    const stats = computeDataStats(pts);
    expect(stats.slope).toBeCloseTo(2, 6);
    expect(stats.intercept).toBeCloseTo(0, 6);
    expect(stats.rSquared).toBeCloseTo(1, 6);
    expect(stats.meanY).toBeCloseTo(5, 6);
  });

  it("generates CSV, APA 7th Edition Table, and LaTeX code", () => {
    const pts = parseTabularData("1, 2\n2, 4");
    expect(toCsv(pts, "Time (s)", "Distance (m)")).toContain('"Time (s)","Distance (m)"');
    expect(toApa7Table(pts, "Motion Trial", "Time", "Distance")).toContain("Table 1");
    expect(toLatexTable(pts, "Motion Trial", "Time", "Distance")).toContain("\\begin{table}");
  });
});
