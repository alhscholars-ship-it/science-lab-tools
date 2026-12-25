"use client";

import React, { useEffect, useState } from "react";
import { LabRegressionChart } from "./LabRegressionChart";
import {
  analyzeLabTrials,
  computeReportChecksum,
  type LabTrialInput,
} from "@/lib/science-validation/lab-analytics";

interface LabReportAnalyticsPanelProps {
  title: string;
  subject: string;
  independentLabel?: string;
  dependentLabel?: string;
  trials: LabTrialInput[];
}

export function LabReportAnalyticsPanel({
  title,
  subject,
  independentLabel,
  dependentLabel,
  trials,
}: LabReportAnalyticsPanelProps) {
  const [checksum, setChecksum] = useState<string>("computing...");
  const report = analyzeLabTrials(trials, { subject });

  useEffect(() => {
    let active = true;
    computeReportChecksum({ title, subject, trials, report })
      .then((hash) => {
        if (active) setChecksum(hash);
      })
      .catch(() => {
        if (active) setChecksum("unavailable");
      });
    return () => {
      active = false;
    };
  }, [title, subject, trials, report]);

  return (
    <div className="mt-4 rounded-xl border border-cyan-400/25 bg-[#060b16] p-4 text-slate-100 print:border-slate-300 print:bg-white print:text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 print:border-slate-300">
        <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300 print:text-slate-900">
          Advance Lab Verification &amp; Regression Engine
        </h4>
        <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-[11px] text-cyan-200 print:border print:border-slate-400 print:bg-slate-100 print:text-slate-800">
          SHA-256: {checksum}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
        <div>
          <span className="text-slate-400 print:text-slate-600">Valid Trials</span>
          <div className="font-semibold">{report.count}</div>
        </div>
        <div>
          <span className="text-slate-400 print:text-slate-600">Linear Fit (R²)</span>
          <div className="font-semibold">
            {report.regression ? report.regression.rSquared.toFixed(4) : "N/A"}
          </div>
        </div>
        <div>
          <span className="text-slate-400 print:text-slate-600">Mean g (Physics)</span>
          <div className="font-semibold">
            {report.meanG !== undefined ? `${report.meanG.toFixed(3)} m/s²` : "N/A"}
          </div>
        </div>
        <div>
          <span className="text-slate-400 print:text-slate-600">% Error vs 9.81</span>
          <div className="font-semibold">
            {report.percentErrorVsG !== undefined
              ? `${report.percentErrorVsG.toFixed(2)}%`
              : "N/A"}
          </div>
        </div>
      </div>

      <LabRegressionChart trials={trials} outliers={report.outliers} xLabel={independentLabel || subject} yLabel={dependentLabel || "Trial Value"} />
      {report.qcWarnings.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-amber-300 print:text-amber-800">
          {report.qcWarnings.map((warn) => (
            <li key={warn}>{warn}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
