export interface XYPoint {
  x: number;
  y: number;
}

export interface DataStats {
  count: number;
  meanX: number;
  meanY: number;
  sdY: number;
  uncertaintyY: number; // Standard Error of the Mean (SD / sqrt(n))
  slope: number;
  intercept: number;
  rSquared: number;
}

export function parseTabularData(raw: string): XYPoint[] {
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const points: XYPoint[] = [];
  for (const line of lines) {
    const parts = line.split(/[\t,;]+|\s+/).filter(Boolean);
    if (parts.length < 2) continue;
    const x = Number(parts[0]);
    const y = Number(parts[1]);
    if (Number.isFinite(x) && Number.isFinite(y)) {
      points.push({ x, y });
    }
  }
  return points;
}

export function computeDataStats(points: XYPoint[]): DataStats {
  const n = points.length;
  if (n === 0) {
    return {
      count: 0,
      meanX: 0,
      meanY: 0,
      sdY: 0,
      uncertaintyY: 0,
      slope: 0,
      intercept: 0,
      rSquared: 0,
    };
  }

  const meanX = points.reduce((acc, p) => acc + p.x, 0) / n;
  const meanY = points.reduce((acc, p) => acc + p.y, 0) / n;

  const varianceY =
    n > 1 ? points.reduce((acc, p) => acc + (p.y - meanY) ** 2, 0) / (n - 1) : 0;
  const sdY = Math.sqrt(varianceY);
  const uncertaintyY = n > 0 ? sdY / Math.sqrt(n) : 0;

  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (const p of points) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }

  const slope = sxx > 0 ? sxy / sxx : 0;
  const intercept = meanY - slope * meanX;
  const rSquared = sxx > 0 && syy > 0 ? (sxy * sxy) / (sxx * syy) : 1;

  return {
    count: n,
    meanX,
    meanY,
    sdY,
    uncertaintyY,
    slope,
    intercept,
    rSquared: Math.max(0, Math.min(1, rSquared)),
  };
}

export function toCsv(points: XYPoint[], xLabel: string, yLabel: string): string {
  const safe = (v: string) => `"${v.replaceAll('"', '""')}"`;
  const rows = [`${safe(xLabel)},${safe(yLabel)}`];
  for (const p of points) {
    rows.push(`${p.x},${p.y}`);
  }
  return rows.join("\n");
}

export function toApa7Table(
  points: XYPoint[],
  title: string,
  xLabel: string,
  yLabel: string,
): string {
  const stats = computeDataStats(points);
  const header = `Table 1\n${title}\n`;
  const cols = `${xLabel}\t${yLabel}\n${"-".repeat(36)}`;
  const body = points.map((p) => `${p.x.toFixed(3)}\t${p.y.toFixed(3)}`).join("\n");
  const note = `\nNote. n = ${stats.count}; M = ${stats.meanY.toFixed(3)}, SD = ${stats.sdY.toFixed(3)}, SEM = ±${stats.uncertaintyY.toFixed(3)}, R² = ${stats.rSquared.toFixed(4)}.`;
  return `${header}${cols}\n${body}\n${"-".repeat(36)}${note}`;
}

export function toLatexTable(
  points: XYPoint[],
  title: string,
  xLabel: string,
  yLabel: string,
): string {
  const stats = computeDataStats(points);
  const rows = points.map((p) => `    ${p.x.toFixed(3)} & ${p.y.toFixed(3)} \\\\`).join("\n");
  return [
    "\\begin{table}[htbp]",
    "  \\centering",
    `  \\caption{${title} ($n=${stats.count}$, $R^2=${stats.rSquared.toFixed(4)}$)}`,
    "  \\begin{tabular}{rr}",
    "    \\toprule",
    `    ${xLabel} & ${yLabel} \\\\`,
    "    \\midrule",
    rows,
    "    \\bottomrule",
    "  \\end{tabular}",
    "\\end{table}",
  ].join("\n");
}
