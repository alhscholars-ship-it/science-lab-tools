import { NextResponse } from "next/server";
import { listCsvColumns } from "@/lib/science-validation/csv-analyzer";
import { calculateLinearRegression } from "@/lib/science-validation/linear-regression";
import { buildLabReportSummary } from "@/lib/science-validation/lab-report-builder";

const MAX_CSV_BYTES = 1 * 1024 * 1024; // 1 MB
const MAX_CSV_ROWS = 10_000;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      action?: "csv-analyze" | "lab-report";
      payload?: Record<string, unknown>;
    };

    const payload =
      body?.payload && typeof body.payload === "object" && !Array.isArray(body.payload)
        ? body.payload
        : {};

    if (body?.action === "csv-analyze") {
      const csvText = typeof payload.csvText === "string" ? payload.csvText : "";
      const xCol = typeof payload.xColumn === "string" ? payload.xColumn : "";
      const yCol = typeof payload.yColumn === "string" ? payload.yColumn : "";

      if (!csvText.trim()) {
        return NextResponse.json(
          { ok: false, error: "csvText is required for csv-analyze." },
          { status: 400 }
        );
      }

      if (Buffer.byteLength(csvText, "utf8") > MAX_CSV_BYTES) {
        return NextResponse.json(
          { ok: false, error: `csvText exceeds maximum allowed size (${MAX_CSV_BYTES} bytes).` },
          { status: 413 }
        );
      }

      const columns = listCsvColumns(csvText);
      const lines = csvText
        .trim()
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);

      if (lines.length - 1 > MAX_CSV_ROWS) {
        return NextResponse.json(
          { ok: false, error: `CSV exceeds maximum allowed row count (${MAX_CSV_ROWS}).` },
          { status: 413 }
        );
      }

      let regression: unknown = null;
      if (lines.length >= 2) {
        const headers = lines[0].split(",").map((h) => h.trim());
        const xi = headers.indexOf(xCol || headers[0] || "");
        const yi = headers.indexOf(yCol || headers[1] || "");
        if (xi >= 0 && yi >= 0) {
          const points: Array<{ x: number; y: number }> = [];
          for (const row of lines.slice(1)) {
            const cells = row.split(",").map((c) => Number(c.trim()));
            if (Number.isFinite(cells[xi]) && Number.isFinite(cells[yi])) {
              points.push({ x: cells[xi], y: cells[yi] });
            }
          }
          if (points.length >= 2) {
            regression = calculateLinearRegression(points);
          }
        }
      }

      return NextResponse.json({
        ok: true,
        action: "csv-analyze",
        rowCount: Math.max(0, lines.length - 1),
        columns,
        regression,
      });
    }

    if (body?.action === "lab-report") {
      const report = buildLabReportSummary(
        payload as unknown as Parameters<typeof buildLabReportSummary>[0]
      );
      return NextResponse.json({
        ok: true,
        action: "lab-report",
        report,
      });
    }

    return NextResponse.json(
      { ok: false, error: "Unsupported action. Use 'csv-analyze' or 'lab-report'." },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }
}
