"use client";

import React, { useMemo, useState } from "react";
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
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
          Deterministic Validation Engine ({solvers.length} Solvers)
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          ScienceCalcHub Computation Studio
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Execute verified SI-unit physics, chemistry, thermodynamics, optics, engineering, and biology models with explicit physical bounds and equations.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {DISCIPLINES.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setSelectedDiscipline(d.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              selectedDiscipline === d.id
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {d.label}
          </button>
        ))}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter solvers by name or slug..."
          className="ml-auto w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm sm:w-64"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="max-h-[540px] overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 lg:col-span-4">
          <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Solvers ({filteredSolvers.length})
          </div>
          <div className="space-y-1">
            {filteredSolvers.map((s) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => handleSelectSolver(s.slug)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                  activeSolver?.slug === s.slug
                    ? "bg-blue-50 font-semibold text-blue-900 ring-1 ring-blue-300"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div>{s.title}</div>
                <div className="text-xs text-slate-400">
                  {s.discipline} &bull; {s.slug}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {activeSolver?.title ?? "Select a Solver"}
              </h2>
              <p className="text-xs text-slate-500">
                Endpoint: <code>POST /api/science-solve</code> &bull; slug:{" "}
                <code>{activeSolver?.slug}</code>
              </p>
            </div>
            <button
              type="button"
              onClick={handleRunSolver}
              disabled={loading || !activeSolver}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Computing..." : "Run Verified Solver"}
            </button>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Input Parameters (JSON)
            </label>
            <textarea
              rows={8}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-900"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Deterministic Output &amp; Validation Diagnostics
            </label>
            <pre className="max-h-80 overflow-auto rounded-lg bg-slate-900 p-4 font-mono text-xs text-emerald-300">
              {output || "// Click \"Run Verified Solver\" to inspect computed values, formulas, and bounds."}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
