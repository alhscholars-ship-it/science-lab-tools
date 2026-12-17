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
    <div className="bg-transparent text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 rounded-2xl border border-cyan-400/20 bg-[#0b1124]/80 p-4 shadow-lg backdrop-blur-md">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {DISCIPLINES.map((d) => {
                const active = selectedDiscipline === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedDiscipline(d.id)}
                    className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? "border-cyan-300/70 bg-gradient-to-r from-violet-600/50 to-cyan-500/35 text-white shadow-sm shadow-cyan-500/20"
                        : "border-white/10 bg-[#070c1a]/85 text-slate-300 hover:border-cyan-400/35 hover:text-white"
                    }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter solvers by name or slug..."
              className="w-full rounded-xl border border-cyan-400/20 bg-[#070c1a]/90 px-3.5 py-2 text-sm text-white placeholder-slate-400 outline-none transition focus:border-cyan-300 lg:w-72"
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="max-h-[580px] overflow-y-auto rounded-2xl border border-cyan-400/20 bg-[#0b1124]/80 p-3 shadow-xl backdrop-blur-md lg:col-span-4">
            <div className="mb-2.5 flex items-center justify-between px-2 pt-1">
              <span className="font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
                Solvers ({filteredSolvers.length})
              </span>
              <span className="text-[11px] text-slate-400">Select model</span>
            </div>
            <div className="space-y-2">
              {filteredSolvers.map((s) => {
                const isSelected = activeSolver?.slug === s.slug;
                return (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => handleSelectSolver(s.slug)}
                    className={`w-full rounded-xl border px-3.5 py-3 text-left transition ${
                      isSelected
                        ? "border-cyan-300/60 bg-cyan-500/15 text-white shadow-sm"
                        : "border-white/10 bg-[#070c1a]/75 text-slate-200 hover:border-cyan-400/30 hover:bg-[#0d1630]/85"
                    }`}
                  >
                    <div className="text-sm font-bold leading-snug text-white">{s.title}</div>
                    <div className="mt-1 font-mono text-[11px] text-cyan-200/80">
                      {s.discipline} · {s.slug}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-400/20 bg-[#0b1124]/80 p-5 shadow-xl backdrop-blur-md sm:p-6 lg:col-span-8">
            {activeSolver ? (
              <>
                <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                      {activeSolver.title}
                    </h2>
                    <p className="mt-1 font-mono text-xs text-slate-300">
                      Endpoint:{" "}
                      <code className="rounded bg-cyan-500/15 px-1.5 py-0.5 text-cyan-200">
                        POST /api/science-solve
                      </code>{" "}
                      · slug:{" "}
                      <code className="rounded bg-violet-500/15 px-1.5 py-0.5 text-violet-200">
                        {activeSolver.slug}
                      </code>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRunSolver}
                    disabled={loading}
                    className="rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-400 px-4 py-2.5 text-xs font-extrabold tracking-wide text-slate-950 shadow-md transition hover:brightness-110 disabled:opacity-60"
                  >
                    {loading ? "Running..." : "Run Verified Solver"}
                  </button>
                </div>

                <div className="mt-5">
                  <label className="mb-2 block font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
                    Input Parameters (JSON)
                  </label>
                  <textarea
                    value={jsonInput}
                    onChange={(e) => setJsonInput(e.target.value)}
                    rows={8}
                    spellCheck={false}
                    className="w-full rounded-xl border border-white/15 bg-[#060a16]/90 p-3.5 font-mono text-xs leading-relaxed text-slate-100 outline-none focus:border-cyan-300"
                  />
                </div>

                <div className="mt-5">
                  <div className="mb-2 font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
                    Deterministic Output & Validation Diagnostics
                  </div>
                  <pre className="max-h-72 overflow-auto rounded-xl border border-white/15 bg-[#060a16]/90 p-3.5 font-mono text-xs leading-relaxed text-emerald-200">
                    {output || "// Click 'Run Verified Solver' to inspect computed values, formulas, and bounds."}
                  </pre>
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-300">No matching solver found for this filter.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
