import {
  calculateSampleUncertainty,
  type SampleUncertaintyResult,
} from "./uncertainty-stats";

export interface CsvColumnAnalysisResult {
  ok: boolean;
  columnName: string;
  validValues: number[];
  invalidRowCount: number;
  stats: SampleUncertaintyResult | null;
  errors: string[];
}

export interface CsvHeaderSummary {
  ok: boolean;
  columns: string[];
  rowCount: number;
  errors: string[];
}

export function listCsvColumns(csvText: string): CsvHeaderSummary {
  if (typeof csvText !== "string" || csvText.trim().length === 0) {
    return {
      ok: false,
      columns: [],
      rowCount: 0,
      errors: ["CSV input is empty."],
    };
  }

  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) {
    return {
      ok: false,
      columns: [],
      rowCount: 0,
      errors: ["CSV must contain a header row and at least one data row."],
    };
  }

  const columns = lines[0].split(",").map((c) => c.trim());
  return {
    ok: true,
    columns,
    rowCount: lines.length - 1,
    errors: [],
  };
}

export function analyzeCsvNumericColumn(
  csvText: string,
  columnIndex: number = 0
): CsvColumnAnalysisResult {
  if (typeof csvText !== "string" || csvText.trim().length === 0) {
    return {
      ok: false,
      columnName: `column_${columnIndex}`,
      validValues: [],
      invalidRowCount: 0,
      stats: null,
      errors: ["CSV input is empty."],
    };
  }

  if (!Number.isInteger(columnIndex) || columnIndex < 0) {
    return {
      ok: false,
      columnName: `column_${columnIndex}`,
      validValues: [],
      invalidRowCount: 0,
      stats: null,
      errors: ["columnIndex must be a non-negative integer."],
    };
  }

  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) {
    return {
      ok: false,
      columnName: `column_${columnIndex}`,
      validValues: [],
      invalidRowCount: 0,
      stats: null,
      errors: ["CSV must contain a header row and at least one data row."],
    };
  }

  const headerCells = lines[0].split(",").map((c) => c.trim());
  const columnName = headerCells[columnIndex] || `column_${columnIndex}`;

  if (columnIndex >= headerCells.length) {
    return {
      ok: false,
      columnName,
      validValues: [],
      invalidRowCount: 0,
      stats: null,
      errors: [`columnIndex ${columnIndex} is out of bounds for ${headerCells.length} columns.`],
    };
  }

  const validValues: number[] = [];
  let invalidRowCount = 0;

  for (let i = 1; i < lines.length; i++) {
    const cells = lines[i].split(",").map((c) => c.trim());
    const raw = cells[columnIndex] ?? "";
    const parsed = Number(raw);
    if (raw.length > 0 && Number.isFinite(parsed)) {
      validValues.push(parsed);
    } else {
      invalidRowCount++;
    }
  }

  const stats = calculateSampleUncertainty(validValues);
  if (!stats.ok) {
    return {
      ok: false,
      columnName,
      validValues,
      invalidRowCount,
      stats,
      errors: stats.errors,
    };
  }

  return {
    ok: true,
    columnName,
    validValues,
    invalidRowCount,
    stats,
    errors: [],
  };
}
