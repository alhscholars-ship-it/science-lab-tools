import { validateNumericInputs } from "./validator";

export interface DataPoint2D {
  x: number;
  y: number;
}

export interface LinearRegressionResult {
  ok: boolean;
  pointCount: number;
  slope: number | null;
  intercept: number | null;
  rSquared: number | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateLinearRegression(
  points: DataPoint2D[]
): LinearRegressionResult {
  const formula =
    "y = m*x + b; m = sum((x_i - x_bar)*(y_i - y_bar)) / sum((x_i - x_bar)^2); b = y_bar - m*x_bar";
  const reference = "Ordinary Least Squares (OLS) Linear Regression";
  const assumptions = [
    "At least 2 finite (x, y) data points with non-zero variance in x",
    "Linear relationship between independent variable x and dependent variable y",
  ];

  if (!Array.isArray(points) || points.length < 2) {
    return {
      ok: false,
      pointCount: Array.isArray(points) ? points.length : 0,
      slope: null,
      intercept: null,
      rSquared: null,
      formula,
      reference,
      assumptions,
      errors: ["At least 2 (x, y) data points are required."],
    };
  }

  const inputSpecs = points.flatMap((pt, idx) => [
    {
      name: `point_${idx + 1}.x`,
      value: pt?.x,
      unit: "x_unit",
      allowNegative: true,
      allowZero: true,
    },
    {
      name: `point_${idx + 1}.y`,
      value: pt?.y,
      unit: "y_unit",
      allowNegative: true,
      allowZero: true,
    },
  ]);

  const validation = validateNumericInputs(inputSpecs);
  if (!validation.valid) {
    return {
      ok: false,
      pointCount: points.length,
      slope: null,
      intercept: null,
      rSquared: null,
      formula,
      reference,
      assumptions,
      errors: validation.errors,
    };
  }

  const n = points.length;
  let sumX = 0;
  let sumY = 0;
  for (const pt of points) {
    sumX += pt.x;
    sumY += pt.y;
  }
  const meanX = sumX / n;
  const meanY = sumY / n;

  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (const pt of points) {
    const dx = pt.x - meanX;
    const dy = pt.y - meanY;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }

  if (sxx === 0) {
    return {
      ok: false,
      pointCount: n,
      slope: null,
      intercept: null,
      rSquared: null,
      formula,
      reference,
      assumptions,
      errors: ["All x values are identical; slope is undefined."],
    };
  }

  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;
  const rSquared = syy === 0 ? 1 : (sxy * sxy) / (sxx * syy);

  return {
    ok: true,
    pointCount: n,
    slope,
    intercept,
    rSquared,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
