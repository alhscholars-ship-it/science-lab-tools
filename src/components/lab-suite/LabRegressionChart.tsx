"use client";

import React from "react";
import type { LabTrialInput } from "@/lib/science-validation/lab-analytics";

interface LabRegressionChartProps {
  trials: LabTrialInput[];
  outliers: string[];
  xLabel: string;
  yLabel: string;
}

export function LabRegressionChart({
  trials,
  outliers,
  xLabel,
  yLabel,
}: LabRegressionChartProps) {
  const valid = trials.filter(
    (t) =>
      Number.isFinite(t.independentValue) &&
      Number.isFinite(t.dependentValue) &&
      t.dependentValue > 0
  );
  if (valid.length < 2) return null;

  const width = 640;
  const height = 240;
  const pad = { top: 18, right: 24, bottom: 38, left: 54 };

  const xs = valid.map((t) => t.independentValue);
  const ys = valid.map((t) => t.dependentValue);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;

  const toX = (v: number) => pad.left + ((v - minX) / spanX) * (width - pad.left - pad.right);
  const toY = (v: number) => height - pad.bottom - ((v - minY) / spanY) * (height - pad.top - pad.bottom);

  const meanX = xs.reduce((a, b) => a + b, 0) / xs.length;
  const meanY = ys.reduce((a, b) => a + b, 0) / ys.length;
  let num = 0;
  let den = 0;
  for (let i = 0; i < valid.length; i++) {
    num += (xs[i] - meanX) * (ys[i] - meanY);
    den += (xs[i] - meanX) ** 2;
  }
  const slope = den > 0 ? num / den : 0;
  const intercept = meanY - slope * meanX;
  const outlierSet = new Set(outliers);

  return (
    <div className="mt-4 rounded-xl border border-cyan-400/25 bg-[#060b16] p-4 print:border-slate-300 print:bg-white">
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-bold uppercase tracking-wider text-cyan-300 print:text-slate-900">
          Live Fit Plot ({xLabel} vs. {yLabel})
        </span>
        <span className="text-slate-400 print:text-slate-600">
          {valid.length} points • Outliers highlighted in amber
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full overflow-visible" role="img" aria-label="Experiment linear regression plot">
        <line x1={pad.left} y1={height - pad.bottom} x2={width - pad.right} y2={height - pad.bottom} stroke="rgba(148,163,184,0.45)" />
        <line x1={pad.left} y1={pad.top} x2={pad.left} y2={height - pad.bottom} stroke="rgba(148,163,184,0.45)" />
        {den > 0 && (
          <line x1={toX(minX)} y1={toY(slope * minX + intercept)} x2={toX(maxX)} y2={toY(slope * maxX + intercept)} stroke="#22d3ee" strokeWidth={2} strokeDasharray="5 4" />
        )}
        {valid.map((t) => {
          const cx = toX(t.independentValue);
          const cy = toY(t.dependentValue);
          const isOutlier = outlierSet.has(t.label);
          return (
            <g key={t.label}>
              <circle cx={cx} cy={cy} r={5} fill={isOutlier ? "#f59e0b" : "#38bdf8"} stroke="#060b16" strokeWidth={1.5} />
              <text x={cx} y={cy - 9} textAnchor="middle" fontSize="10" fill="#cbd5e1">{t.label}</text>
            </g>
          );
        })}
        <text x={(pad.left + width - pad.right) / 2} y={height - 8} textAnchor="middle" fontSize="11" fill="#94a3b8">{xLabel}</text>
      </svg>
    </div>
  );
}
