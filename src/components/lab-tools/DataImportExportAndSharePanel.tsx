"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  computeDataStats,
  parseTabularData,
  toApa7Table,
  toCsv,
  toLatexTable,
} from "@/lib/data-export/formats";
import { buildShareableLabUrl, decodeLabState } from "@/lib/lab-share/url-state";

const DEFAULT_DATA = "0.25\t1.01\n0.50\t2.02\n0.75\t3.04\n1.00\t4.02\n1.25\t5.05";

export function DataImportExportAndSharePanel() {
  const [title, setTitle] = useState("Pendulum T² vs Length");
  const [xLabel, setXLabel] = useState("Length (m)");
  const [yLabel, setYLabel] = useState("T² (s²)");
  const [rawData, setRawData] = useState(DEFAULT_DATA);
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const token = new URLSearchParams(window.location.search).get("labState");
    if (!token) return;
    const decoded = decodeLabState(token);
    if (!decoded) return;
    queueMicrotask(() => {
      setTitle(decoded.title);
      setXLabel(decoded.xLabel);
      setYLabel(decoded.yLabel);
      setRawData(decoded.rawData);
      setStatusMsg("Shared lab report loaded from URL.");
    });
  }, []);

  const points = useMemo(() => parseTabularData(rawData), [rawData]);
  const stats = useMemo(() => computeDataStats(points), [points]);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatusMsg(`${label} copied to clipboard.`);
    } catch {
      setStatusMsg(`Unable to copy ${label}.`);
    }
  };

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(`${filename} downloaded.`);
  };

  const handleShareLink = async () => {
    const origin =
      typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname}`
        : "https://sciencecalchub.com/experiment-lab";
    const shareUrl = buildShareableLabUrl(origin, {
      v: 1,
      title,
      xLabel,
      yLabel,
      rawData,
    });
    await copyText(shareUrl, "Shareable lab link");
  };

  return (
    <section
      aria-label="Data Import, Export, and Shareable Lab Link"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Data Import / Export &amp; Shareable Report Link
          </h2>
          <p className="text-sm text-slate-600">
            Paste Excel/Google Sheets data for instant mean, SD, SEM, R², APA 7th, LaTeX, CSV, and zero-DB share links.
          </p>
        </div>
        <button
          type="button"
          onClick={handleShareLink}
          className="rounded-lg bg-emerald-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-emerald-800"
        >
          Copy Shareable Lab URL
        </button>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <label className="text-sm">
          <span className="font-medium text-slate-700">Report Title</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5"
          />
        </label>
        <label className="text-sm">
          <span className="font-medium text-slate-700">X-Axis Label</span>
          <input
            type="text"
            value={xLabel}
            onChange={(e) => setXLabel(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5"
          />
        </label>
        <label className="text-sm">
          <span className="font-medium text-slate-700">Y-Axis Label</span>
          <input
            type="text"
            value={yLabel}
            onChange={(e) => setYLabel(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5"
          />
        </label>
      </div>

      <label className="mt-4 block text-sm">
        <span className="font-medium text-slate-700">
          Paste Excel / Google Sheets Data (X, Y columns)
        </span>
        <textarea
          rows={5}
          value={rawData}
          onChange={(e) => setRawData(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 font-mono text-xs"
        />
      </label>

      <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 text-xs sm:grid-cols-5">
        <div>
          <span className="text-slate-500">Rows (n)</span>
          <div className="font-semibold text-slate-900">{stats.count}</div>
        </div>
        <div>
          <span className="text-slate-500">Mean Y</span>
          <div className="font-semibold text-slate-900">{stats.meanY.toFixed(3)}</div>
        </div>
        <div>
          <span className="text-slate-500">SD (Y)</span>
          <div className="font-semibold text-slate-900">{stats.sdY.toFixed(3)}</div>
        </div>
        <div>
          <span className="text-slate-500">SEM (±)</span>
          <div className="font-semibold text-slate-900">{stats.uncertaintyY.toFixed(3)}</div>
        </div>
        <div>
          <span className="text-slate-500">R²</span>
          <div className="font-semibold text-slate-900">{stats.rSquared.toFixed(4)}</div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => copyText(toApa7Table(points, title, xLabel, yLabel), "APA 7th Table")}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          Copy APA 7th Table
        </button>
        <button
          type="button"
          onClick={() => copyText(toLatexTable(points, title, xLabel, yLabel), "LaTeX Table")}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          Copy LaTeX Code
        </button>
        <button
          type="button"
          onClick={() =>
            downloadFile(toCsv(points, xLabel, yLabel), "lab-data.csv", "text/csv;charset=utf-8")
          }
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          Download CSV
        </button>
      </div>

      {statusMsg && (
        <p role="status" className="mt-3 text-xs font-medium text-emerald-700">
          {statusMsg}
        </p>
      )}
    </section>
  );
}
