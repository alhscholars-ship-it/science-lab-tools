"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { evaluateBiologyCalculator } from "@/lib/biology/engine";
import type { BiologyCalculatorSpec } from "@/lib/biology/types";

type Props = {
  spec: BiologyCalculatorSpec;
};

export function BiologyCalculatorClient({ spec }: Props) {
  const initialValues = useMemo(() => {
    const map: Record<string, number> = {};
    for (const input of spec.inputs) {
      map[input.key] = input.defaultValue;
    }
    return map;
  }, [spec.inputs]);

  const [values, setValues] = useState<Record<string, number>>(initialValues);
  const [copied, setCopied] = useState(false);
  const output = useMemo(() => evaluateBiologyCalculator(spec, values), [spec, values]);

  return (
    <div className="space-y-6 rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-4 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Formula: {spec.formulaDisplay}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{spec.summary}</p>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
          {spec.level}
        </span>
      </div>

      {spec.educationalDisclaimer ? (
        <div className="rounded-xl border border-amber-300/80 bg-amber-50/90 p-3 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          {spec.educationalDisclaimer}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        {spec.inputs.map((field) => (
          <label key={field.key} className="block space-y-1.5">
            <span className="flex items-center justify-between text-sm font-medium text-slate-800 dark:text-slate-200">
              <span>{field.label}</span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {field.unit}
              </span>
            </span>
            <input
              type="number"
              step={field.step ?? "any"}
              value={values[field.key] ?? ""}
              placeholder={field.placeholder}
              onChange={(e) => {
                const next = Number(e.target.value);
                setValues((prev) => ({ ...prev, [field.key]: next }));
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>
        ))}
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/40">
        {output.ok ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setValues(initialValues);
                    setCopied(false);
                  }}
                  className="rounded-lg border border-slate-300 bg-white/80 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  Reset Defaults
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const summary = `${spec.name}: ${output.primaryValue} ${output.unit} (${spec.formulaDisplay})`;
                    navigator.clipboard?.writeText(summary).catch(() => {});
                    setCopied(true);
                  }}
                  className="rounded-lg border border-emerald-500/50 bg-white/80 px-2.5 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-50 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-200"
                >
                  {copied ? "Copied" : "Copy Summary"}
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                {output.primaryLabel}
              </span>
              <span className="font-mono text-3xl font-bold text-emerald-950 dark:text-emerald-100">
                {output.primaryValue}{" "}
                <span className="text-base font-normal text-emerald-700 dark:text-emerald-300">
                  {output.unit}
                </span>
              </span>
            </div>

            {output.secondaryMetrics.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-3">
                {output.secondaryMetrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-white/80 p-3 dark:bg-slate-900/70">
                    <div className="text-xs text-slate-500 dark:text-slate-400">{m.label}</div>
                    <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {output.steps.length > 0 ? (
              <div className="space-y-1.5 border-t border-emerald-200/80 pt-3 dark:border-emerald-800/60">
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-900 dark:text-emerald-200">
                  Step-by-Step Working
                </div>
                {output.steps.map((s) => (
                  <div key={s.label} className="flex flex-wrap justify-between gap-2 font-mono text-xs text-slate-700 dark:text-slate-300">
                    <span>{s.label}: {s.equation}</span>
                    <span className="font-semibold">{s.result}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <p className="text-sm font-medium text-rose-700 dark:text-rose-300">{output.error}</p>
        )}

        {output.warnings.length > 0 ? (
          <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-amber-800 dark:text-amber-200">
            {output.warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium">
        <Link
          href="/experiment-lab"
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Open in Experiment Lab
        </Link>
        <Link
          href="/studio"
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Printable A4 Lab Sheet (/studio)
        </Link>
        <Link
          href={`/articles/biology/${spec.relatedArticleSlugs[0] ?? "biology-lab-fundamentals"}`}
          className="rounded-lg bg-emerald-700 px-3 py-1.5 text-white hover:bg-emerald-800"
        >
          Read Study Guide
        </Link>
      </div>
    </div>
  );
}
