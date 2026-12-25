"use client";

import React, { useMemo, useState } from "react";
import { LabReportAnalyticsPanel } from "./LabReportAnalyticsPanel";

type TrialRow = {
  id: number;
  label: string;
  independentValue: number;
  dependentValue: number;
};

const PRESETS: Record<
  string,
  {
    title: string;
    subject: string;
    level: string;
    hypothesis: string;
    independentVar: string;
    dependentVar: string;
    controlledVars: string;
    apparatus: string[];
    safetyNotes: string[];
    procedure: string[];
    trials: TrialRow[];
  }
> = {
  pendulum: {
    title: "Simple Pendulum Period vs. Length",
    subject: "Physics",
    level: "Intermediate / Lab",
    hypothesis:
      "Increasing pendulum length increases the time period proportionally to the square root of length for small angles under 10 degrees.",
    independentVar: "String Length L (m)",
    dependentVar: "Time Period T (s)",
    controlledVars: "Bob mass, release angle (< 10°), air draft, room temperature",
    apparatus: [
      "Retort stand & clamp",
      "Metal bob with hook",
      "Braided string & meter ruler",
      "Digital stopwatch (0.01 s resolution)",
      "Protractor",
    ],
    safetyNotes: [
      "Secure retort stand base so it does not tip during swings.",
      "Keep release angle below 10 degrees for simple harmonic approximation.",
    ],
    procedure: [
      "Measure string length L from pivot to center of bob using meter ruler.",
      "Displace bob less than 10 degrees and release without push.",
      "Record total time for 10 complete oscillations, then divide by 10 to get T.",
      "Repeat across at least 4 lengths and compute experimental g = 4 * pi^2 * L / T^2.",
    ],
    trials: [
      { id: 1, label: "Run 1", independentValue: 0.3, dependentValue: 1.1 },
      { id: 2, label: "Run 2", independentValue: 0.5, dependentValue: 1.42 },
      { id: 3, label: "Run 3", independentValue: 0.7, dependentValue: 1.68 },
      { id: 4, label: "Run 4", independentValue: 0.9, dependentValue: 1.9 },
    ],
  },
  titration: {
    title: "Acid-Base Titration Endpoint Analysis",
    subject: "Chemistry",
    level: "Advanced Lab",
    hypothesis:
      "At equivalence, moles of titrant added match stoichiometric moles of analyte within indicator transition tolerance.",
    independentVar: "Titrant Volume V (mL)",
    dependentVar: "Measured pH",
    controlledVars: "Analyte concentration, temperature (25 °C), indicator drops, stirring rate",
    apparatus: [
      "50 mL burette & burette stand",
      "250 mL conical flask & pipette",
      "pH meter or phenolphthalein indicator",
      "Magnetic stirrer",
    ],
    safetyNotes: [
      "Wear lab coat, chemical splash goggles, and nitrile gloves.",
      "Neutralize spills before disposal according to lab safety rules.",
    ],
    procedure: [
      "Rinse and fill burette with standard titrant; record initial meniscus reading.",
      "Pipette fixed volume of analyte into conical flask with indicator.",
      "Add titrant dropwise near endpoint and log volume vs. pH.",
    ],
    trials: [
      { id: 1, label: "Step 1", independentValue: 5.0, dependentValue: 1.4 },
      { id: 2, label: "Step 2", independentValue: 10.0, dependentValue: 1.9 },
      { id: 3, label: "Step 3", independentValue: 15.0, dependentValue: 7.0 },
      { id: 4, label: "Step 4", independentValue: 20.0, dependentValue: 12.1 },
    ],
  },
};

export default function ExperimentLabSuite() {
  const [presetKey, setPresetKey] = useState<string>("pendulum");
  const initial = PRESETS.pendulum;

  const [title, setTitle] = useState(initial.title);
  const [subject, setSubject] = useState(initial.subject);
  const [level, setLevel] = useState(initial.level);
  const [hypothesis, setHypothesis] = useState(initial.hypothesis);
  const [independentVar, setIndependentVar] = useState(initial.independentVar);
  const [dependentVar, setDependentVar] = useState(initial.dependentVar);
  const [controlledVars, setControlledVars] = useState(initial.controlledVars);
  const [apparatusText, setApparatusText] = useState(initial.apparatus.join("\n"));
  const [safetyText, setSafetyText] = useState(initial.safetyNotes.join("\n"));
  const [procedureText, setProcedureText] = useState(initial.procedure.join("\n"));
  const [trials, setTrials] = useState<TrialRow[]>(initial.trials);
  const [conclusion, setConclusion] = useState(
    "Data supports the hypothesis; repeat runs reduce random timing and reading error."
  );

  const applyPreset = (key: string) => {
    setPresetKey(key);
    const p = PRESETS[key];
    if (!p) return;
    setTitle(p.title);
    setSubject(p.subject);
    setLevel(p.level);
    setHypothesis(p.hypothesis);
    setIndependentVar(p.independentVar);
    setDependentVar(p.dependentVar);
    setControlledVars(p.controlledVars);
    setApparatusText(p.apparatus.join("\n"));
    setSafetyText(p.safetyNotes.join("\n"));
    setProcedureText(p.procedure.join("\n"));
    setTrials(p.trials);
  };

  const addTrial = () => {
    const nextId = trials.length + 1;
    setTrials([
      ...trials,
      { id: nextId, label: `Run ${nextId}`, independentValue: 0, dependentValue: 0 },
    ]);
  };

  const updateTrial = (
    id: number,
    field: "independentValue" | "dependentValue" | "label",
    raw: string
  ) => {
    setTrials((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (field === "label") return { ...row, label: raw };
        const parsed = Number(raw);
        return { ...row, [field]: Number.isFinite(parsed) ? parsed : 0 };
      })
    );
  };

  const removeTrial = (id: number) => {
    if (trials.length <= 1) return;
    setTrials((prev) => prev.filter((row) => row.id !== id));
  };

  const stats = useMemo(() => {
    if (!trials.length) return { meanY: 0, minY: 0, maxY: 0, spanY: 0 };
    const ys = trials.map((t) => t.dependentValue);
    const sum = ys.reduce((acc, v) => acc + v, 0);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    return {
      meanY: Number((sum / ys.length).toFixed(4)),
      minY,
      maxY,
      spanY: Number((maxY - minY).toFixed(4)),
    };
  }, [trials]);

  const apparatusList = apparatusText
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const safetyList = safetyText
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const procedureList = procedureText
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
              Lab Report &amp; PDF Workspace
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Experiment Lab &amp; PDF Builder
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Design experiments, record trial readings, compute live summary metrics, and export a clean lab report PDF.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Experiment Preset"
              value={presetKey}
              onChange={(e) => applyPreset(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-100 focus:border-indigo-400 focus:outline-none"
            >
              <option value="pendulum">Preset: Simple Pendulum (Physics)</option>
              <option value="titration">Preset: Acid-Base Titration (Chemistry)</option>
            </select>

            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
            >
              Save / Download PDF
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/10 px-4 py-2.5 print:hidden"><span className="font-mono text-xs font-bold uppercase tracking-wider text-fuchsia-300">Part 1 • Lab Workspace (Edit &amp; Enter Readings)</span><span className="text-xs text-slate-300">Changes below update the final report sheet automatically</span></div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/10 px-4 py-2.5 print:hidden"><span className="font-mono text-xs font-bold uppercase tracking-wider text-fuchsia-300">Part 1 • Lab Workspace (Edit &amp; Enter Readings)</span><span className="text-xs text-slate-300">Changes below update the final report sheet automatically</span></div>
        <div className="grid gap-6 lg:grid-cols-2 print:hidden">
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/90 p-5">
            <h2 className="text-base font-semibold text-white">1. Experiment Design &amp; Variables</h2>

            <label className="block text-sm font-medium text-slate-300">
              Experiment Title
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm font-medium text-slate-300">
                Subject
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                />
              </label>
              <label className="block text-sm font-medium text-slate-300">
                Level
                <input
                  type="text"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                />
              </label>
            </div>

            <label className="block text-sm font-medium text-slate-300">
              Hypothesis
              <textarea
                rows={3}
                value={hypothesis}
                onChange={(e) => setHypothesis(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm font-medium text-slate-300">
                Independent Variable
                <input
                  type="text"
                  value={independentVar}
                  onChange={(e) => setIndependentVar(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                />
              </label>
              <label className="block text-sm font-medium text-slate-300">
                Dependent Variable
                <input
                  type="text"
                  value={dependentVar}
                  onChange={(e) => setDependentVar(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                />
              </label>
            </div>

            <label className="block text-sm font-medium text-slate-300">
              Controlled Variables
              <input
                type="text"
                value={controlledVars}
                onChange={(e) => setControlledVars(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </label>
          </div>

          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/90 p-5">
            <h2 className="text-base font-semibold text-white">2. Apparatus, Safety &amp; Steps</h2>

            <label className="block text-sm font-medium text-slate-300">
              Apparatus (one item per line)
              <textarea
                rows={3}
                value={apparatusText}
                onChange={(e) => setApparatusText(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </label>

            <label className="block text-sm font-medium text-slate-300">
              Safety Precautions (one item per line)
              <textarea
                rows={2}
                value={safetyText}
                onChange={(e) => setSafetyText(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </label>

            <label className="block text-sm font-medium text-slate-300">
              Procedure Steps (one step per line)
              <textarea
                rows={4}
                value={procedureText}
                onChange={(e) => setProcedureText(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </label>

            <label className="block text-sm font-medium text-slate-300">
              Conclusion &amp; Error Evaluation
              <textarea
                rows={2}
                value={conclusion}
                onChange={(e) => setConclusion(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </label>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/90 p-5 print:hidden">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">3. Observation &amp; Trial Readings</h2>
            <button
              type="button"
              onClick={addTrial}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-100 hover:bg-slate-800"
            >
              + Add Trial Row
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950 text-slate-300">
                  <th className="p-2">Trial</th>
                  <th className="p-2">{independentVar}</th>
                  <th className="p-2">{dependentVar}</th>
                  <th className="p-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {trials.map((row) => (
                  <tr key={row.id} className="border-b border-slate-800/70">
                    <td className="p-2">
                      <input
                        type="text"
                        value={row.label}
                        onChange={(e) => updateTrial(row.id, "label", e.target.value)}
                        className="w-28 rounded border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        step="any"
                        value={row.independentValue}
                        onChange={(e) => updateTrial(row.id, "independentValue", e.target.value)}
                        className="w-36 rounded border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        step="any"
                        value={row.dependentValue}
                        onChange={(e) => updateTrial(row.id, "dependentValue", e.target.value)}
                        className="w-36 rounded border border-slate-700 bg-slate-950 px-2 py-1 text-white"
                      />
                    </td>
                    <td className="p-2 text-right">
                      <button
                        type="button"
                        onClick={() => removeTrial(row.id)}
                        className="text-xs font-medium text-rose-400 hover:underline"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2.5 print:hidden"><span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">Part 2 • Final Lab Report Sheet (Print / PDF Ready)</span><span className="text-xs text-slate-300">Formatted laboratory output ready for Save / Download PDF</span></div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2.5 print:hidden"><span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">Part 2 • Final Lab Report Sheet (Print / PDF Ready)</span><span className="text-xs text-slate-300">Formatted laboratory output ready for Save / Download PDF</span></div>
        <section className="space-y-5 rounded-2xl border border-cyan-400/25 bg-gradient-to-b from-[#0d152a] to-[#080e1c] p-8 text-slate-100 shadow-xl">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-cyan-400/15 pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-fuchsia-300">
                {subject} • {level}
              </span>
              <h2 className="text-2xl font-bold">{title}</h2>
            </div>
            <span className="text-xs text-cyan-300">ScienceCalcHub — Lab Report &amp; PDF</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">Hypothesis</h3>
              <p className="mt-1 text-sm leading-relaxed">{hypothesis}</p>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">Variables</h3>
              <ul className="mt-1 space-y-1 text-sm">
                <li>
                  <strong>Independent:</strong> {independentVar}
                </li>
                <li>
                  <strong>Dependent:</strong> {dependentVar}
                </li>
                <li>
                  <strong>Controlled:</strong> {controlledVars}
                </li>
              </ul>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">Apparatus</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
                {apparatusList.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">Safety Notes</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
                {safetyList.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">Procedure</h3>
            <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm">
              {procedureList.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Recorded Trials &amp; Summary
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-3 rounded-lg border border-cyan-400/20 bg-[#060b16] p-3 text-xs text-slate-200 sm:grid-cols-4">
              <div>
                <span className="text-slate-400">Mean ({dependentVar}):</span>{" "}
                <strong>{stats.meanY}</strong>
              </div>
              <div>
                <span className="text-slate-400">Min:</span> <strong>{stats.minY}</strong>
              </div>
              <div>
                <span className="text-slate-400">Max:</span> <strong>{stats.maxY}</strong>
              </div>
              <div>
                <span className="text-slate-400">Range:</span> <strong>{stats.spanY}</strong>
              </div>
            </div>

            <table className="mt-3 w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-cyan-400/20 text-cyan-200">
                  <th className="py-1.5 pr-3">Trial</th>
                  <th className="py-1.5 pr-3">{independentVar}</th>
                  <th className="py-1.5 pr-3">{dependentVar}</th>
                </tr>
              </thead>
              <tbody>
                {trials.map((row) => (
                  <tr key={row.id} className="border-b border-white/10 text-slate-200">
                    <td className="py-1.5 pr-3">{row.label}</td>
                    <td className="py-1.5 pr-3">{row.independentValue}</td>
                    <td className="py-1.5 pr-3">{row.dependentValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <LabReportAnalyticsPanel title={title} subject={subject} independentLabel={independentVar} dependentLabel={dependentVar} trials={trials.map((t) => ({ label: t.label, independentValue: t.independentValue, dependentValue: t.dependentValue }))} />
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">Conclusion</h3>
            <p className="mt-1 text-sm leading-relaxed">{conclusion}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
