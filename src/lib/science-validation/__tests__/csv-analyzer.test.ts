import { describe, expect, it } from "vitest";
import { analyzeCsvNumericColumn } from "../csv-analyzer";

describe("analyzeCsvNumericColumn", () => {
  it("parses valid CSV rows, counts invalid cells, and computes uncertainty stats", () => {
    const csv = [
      "trial,voltage_v",
      "1,5.0",
      "2,5.2",
      "3,bad",
      "4,4.9",
    ].join("\n");

    const res = analyzeCsvNumericColumn(csv, 1);

    expect(res.ok).toBe(true);
    expect(res.columnName).toBe("voltage_v");
    expect(res.validValues).toEqual([5.0, 5.2, 4.9]);
    expect(res.invalidRowCount).toBe(1);
    expect(res.stats?.ok).toBe(true);
    expect(res.stats?.mean).toBeCloseTo(5.033333, 5);
  });

  it("rejects empty CSV or out-of-range column index", () => {
    expect(analyzeCsvNumericColumn("", 0).ok).toBe(false);
    expect(analyzeCsvNumericColumn("a,b\n1,2", 5).ok).toBe(false);
  });
});
