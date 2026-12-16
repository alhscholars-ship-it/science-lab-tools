"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { ScienceDiscipline } from "@/lib/science-validation/registry";

export interface StudioSolverSummary {
  slug: string;
  title: string;
  discipline: ScienceDiscipline;
}

const SAMPLE_INPUTS: Record<string, Record<string, unknown>> = {
  "carnot-thermodynamics": {
    hotReservoirTempK: 600,
    coldReservoirTempK: 300,
    hotReservoirHeatJoules: 1000,
  },
  "special-relativity": {
    velocityMetersPerSec: 179875474.8,
    properTimeSeconds: 10,
    properLengthMeters: 100,
    restMassKg: 1,
  },
  "ac-circuit": {
    resistanceOhms: 30,
    frequencyHz: 50,
    inductanceHenrys: 0.12732395,
    rmsVoltageVolts: 100,
  },
  "diffraction-grating": {
    wavelengthMeters: 500e-9,
    linesPerMillimeter: 500,
    diffractionOrderM: 2,
  },
  "buffer-ph": {
    pKa: 4.76,
    conjugateBaseMolarity: 0.1,
    weakAcidMolarity: 0.1,
  },
  "projectile-motion": {
    launchSpeed: 20,
    launchAngle: 45,
    angleUnit: "deg",
  },
};

const DISCIPLINES: Array<{ id: "all" | ScienceDiscipline; label: string }> = [
  { id: "all", label: "All Disciplines" },
  { id: "physics", label: "Physics" },
  { id: "chemistry", label: "Chemistry" },
  { id: "thermodynamics", label: "Thermodynamics" },
  { id: "optics-quantum", label: "Optics & Quantum" },
  { id: "engineering", label: "Engineering" },
  { id: "biology", label: "Biology" },
];

export default function ScienceSolverStudio({
  solvers,
}: {
  solvers: StudioSolverSummary[];
}) {
  const [selectedDiscipline, setSelectedDiscipline] = useState<"all" | ScienceDiscipline>("all");
  const [search, setSearch] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string>(
    solvers.find((s) => s.slug === "carnot-thermodynamics")?.slug ?? solvers[0]?.slug ?? ""
  );
  const [jsonInput, setJsonInput] = useState<string>(
    JSON.stringify(SAMPLE_INPUTS["carnot-thermodynamics"] ?? {}, null, 2)
  );
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const paramSlug = new URLSearchParams(window.location.search).get("solver");
    if (paramSlug && solvers.some((s) => s.slug === paramSlug)) {
      setSelectedSlug(paramSlug);
      setJsonInput(JSON.stringify(SAMPLE_INPUTS[paramSlug] ?? {}, null, 2));
    }
  }, [solvers]);

  const filteredSolvers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return solvers.filter((s) => {
      const matchDisc = selectedDiscipline === "all" || s.discipline === selectedDiscipline;
      const matchQuery =
        !q || s.title.toLowerCase().includes(q) || s.slug.toLowerCase().includes(q);
      return matchDisc && matchQuery;
    });
  }, [solvers, selectedDiscipline, search]);

  const activeSolver = useMemo(
    () => solvers.find((s) => s.slug === selectedSlug) ?? filteredSolvers[0],
    [solvers, selectedSlug, filteredSolvers]
  );

  function handleSelectSolver(slug: string) {
    setSelectedSlug(slug);
    setJsonInput(JSON.stringify(SAMPLE_INPUTS[slug] ?? {}, null, 2));
    setOutput("");
  }

  async function handleRunSolver() {
    if (!activeSolver) return;
    setLoading(true);
    try {
      const parsed = JSON.parse(jsonInput) as Record<string, unknown>;
      const res = await fetch("/api/science-solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: activeSolver.slug, input: parsed }),
      });
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(
        JSON.stringify(
          {
            ok: false,
            error: err instanceof Error ? err.message : "Invalid JSON input.",
          },
          null,
          2
        )
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-7 rounded-2xl border border-cyan-400/20 bg-[#0b1124]/95 p-6 shadow-xl shadow-black/50">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs font-bold text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Deterministic Validation Engine ({solvers.length} Solvers)
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            ScienceCalcHub Computation Studio
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">
            Execute verified SI-unit physics, chemistry, thermodynamics, optics, engineering, and biology models with explicit physical bounds and equations.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
            {DISCIPLINES.map((d) => {
              const active = selectedDiscipline === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDiscipline(d.id)}
                  className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-cyan-400/70 bg-gradient-to-r from-violet-600/40 to-cyan-500/30 text-white shadow-md shadow-cyan-500/15"
                      : "border-white/10 bg-[#060a15] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter solvers by name or slug..."
              className="ml-auto w-full rounded-xl border border-white/15 bg-[#060a15] px-3.5 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 sm:w-64"
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="max-h-[560px] overflow-y-auto rounded-2xl border border-cyan-400/20 bg-[#0b1124]/95 p-3 shadow-xl shadow-black/40 lg:col-span-4">
            <div className="mb-2 px-2 font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
              Solvers ({filteredSolvers.length})
            </div>
            <div className="space-y-1.5">
              {filteredSolvers.map((s) => {
                const isSelected = activeSolver?.slug === s.slug;
                return (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => handleSelectSolver(s.slug)}
                    className={`w-full rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                      isSelected
                        ? "border-cyan-400/60 bg-cyan-400/15 font-bold text-white"
                        : "border-white/5 bg-[#060a15]/80 text-slate-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <div>{s.title}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                      {s.discipline} &bull; {s.slug}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-cyan-400/20 bg-[#0b1124]/95 p-5 shadow-xl shadow-black/40 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-white">
                  {activeSolver?.title ?? "Select a Solver"}
                </h2>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  Endpoint: <code className="text-cyan-300">POST /api/science-solve</code> &bull; slug:{" "}
                  <code className="text-fuchsia-300">{activeSolver?.slug}</code>
                </p>
              </div>
              <button
                type="button"
                onClick={handleRunSolver}
                disabled={loading || !activeSolver}
                className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-cyan-500/20 hover:opacity-95 disabled:opacity-50"
              >
                {loading ? "Computing..." : "Run Verified Solver"}
              </button>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
                Input Parameters (JSON)
              </label>
              <textarea
                rows={8}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#060a15] p-3.5 font-mono text-xs text-slate-100 outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
                Deterministic Output &amp; Validation Diagnostics
              </label>
              <pre className="max-h-80 overflow-auto rounded-xl border border-white/10 bg-[#060a15] p-4 font-mono text-xs text-emerald-300">
                {output || "// Click "Run Verified Solver" to inspect computed values, formulas, and bounds."}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
