export interface LabTrialInput {
  label: string;
  independentValue: number;
  dependentValue: number;
}

export interface RegressionSummary {
  slope: number;
  intercept: number;
  rSquared: number;
  maxAbsResidual: number;
}

export interface LabAnalyticsReport {
  count: number;
  meanDependent: number;
  minDependent: number;
  maxDependent: number;
  rangeDependent: number;
  meanG?: number;
  percentErrorVsG?: number;
  regression?: RegressionSummary;
  outliers: string[];
  qcWarnings: string[];
}

export function analyzeLabTrials(
  trials: LabTrialInput[],
  options?: { subject?: string; referenceG?: number }
): LabAnalyticsReport {
  const valid = trials.filter(
    (t) =>
      Number.isFinite(t.independentValue) &&
      Number.isFinite(t.dependentValue) &&
      t.dependentValue > 0
  );

  const count = valid.length;
  if (count === 0) {
    return {
      count: 0,
      meanDependent: 0,
      minDependent: 0,
      maxDependent: 0,
      rangeDependent: 0,
      outliers: [],
      qcWarnings: ["No valid positive trial readings provided."],
    };
  }

  const dep = valid.map((t) => t.dependentValue);
  const meanDependent = dep.reduce((a, b) => a + b, 0) / count;
  const minDependent = Math.min(...dep);
  const maxDependent = Math.max(...dep);
  const rangeDependent = maxDependent - minDependent;

  const qcWarnings: string[] = [];
  if (count < 3) {
    qcWarnings.push("Fewer than 3 trials: uncertainty and outlier detection are limited.");
  }

  let regression: RegressionSummary | undefined;
  if (count >= 2) {
    const xs = valid.map((t) => t.independentValue);
    const ys = valid.map((t) => t.dependentValue);
    const meanX = xs.reduce((a, b) => a + b, 0) / count;
    const meanY = ys.reduce((a, b) => a + b, 0) / count;

    let num = 0;
    let den = 0;
    for (let i = 0; i < count; i++) {
      const dx = xs[i] - meanX;
      num += dx * (ys[i] - meanY);
      den += dx * dx;
    }

    if (den > 0) {
      const slope = num / den;
      const intercept = meanY - slope * meanX;
      let ssRes = 0;
      let ssTot = 0;
      let maxAbsResidual = 0;

      for (let i = 0; i < count; i++) {
        const pred = slope * xs[i] + intercept;
        const res = ys[i] - pred;
        ssRes += res * res;
        ssTot += (ys[i] - meanY) * (ys[i] - meanY);
        maxAbsResidual = Math.max(maxAbsResidual, Math.abs(res));
      }

      const rSquared = ssTot > 0 ? Math.max(0, 1 - ssRes / ssTot) : 1;
      regression = { slope, intercept, rSquared, maxAbsResidual };
    }
  }

  const isPhysics = (options?.subject ?? "").toLowerCase().includes("physics");
  const refG = options?.referenceG ?? 9.80665;
  let meanG: number | undefined;
  let percentErrorVsG: number | undefined;
  const gMap = new Map<string, number>();

  if (isPhysics) {
    const gEntries = valid
      .filter((t) => t.independentValue > 0 && t.dependentValue > 0)
      .map((t) => ({
        label: t.label,
        g: (4 * Math.PI * Math.PI * t.independentValue) / (t.dependentValue * t.dependentValue),
      }));

    if (gEntries.length > 0) {
      meanG = gEntries.reduce((a, b) => a + b.g, 0) / gEntries.length;
      percentErrorVsG = (Math.abs(meanG - refG) / refG) * 100;
      for (const e of gEntries) gMap.set(e.label, e.g);
    }
  }

  const valuesForOutlier =
    gMap.size >= 3
      ? valid.map((t) => ({ label: t.label, v: gMap.get(t.label) ?? t.dependentValue }))
      : valid.map((t) => ({ label: t.label, v: t.dependentValue }));

  const sorted = [...valuesForOutlier.map((x) => x.v)].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const outliers =
    median > 0
      ? valuesForOutlier
          .filter((x) => Math.abs(x.v - median) / median > 0.15)
          .map((x) => x.label)
      : [];

  if (outliers.length > 0) {
    qcWarnings.push(`Outlier check flagged: ${outliers.join(", ")} (>15% from median).`);
  }

  return {
    count,
    meanDependent,
    minDependent,
    maxDependent,
    rangeDependent,
    meanG,
    percentErrorVsG,
    regression,
    outliers,
    qcWarnings,
  };
}

export async function computeReportChecksum(payload: unknown): Promise<string> {
  const encoded = new TextEncoder().encode(JSON.stringify(payload));
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 16);
}
