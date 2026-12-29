"use client";

import { SectionIcon } from "@/components/layout/section-icons";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type CalcKey = "molarity" | "density" | "force" | "projectile";
type HistoryItem = { id: string; tool: string; formula: string; output: string };

const TASKS = [
  {
    num: "01",
    title: "Calculate",
    tag: "SI SOLVER",
    desc: "Crush chemistry, physics, and lab numericals with instant SI unit checks and step-by-step reasoning.",
    href: "/calculators"
  },
  {
    num: "02",
    title: "Study Formulas",
    tag: "CORE EQUATIONS",
    desc: "Lock in core equations, physical constants, and dimensional relationships in one structured hub.",
    href: "/formulas"
  },
  {
    num: "03",
    title: "Write Reports",
    tag: "LAB DOCS",
    desc: "Structure observations, methods, error analysis, and conclusions cleanly for practical assessments.",
    href: "/lab-reports"
  },
  {
    num: "04",
    title: "Plan Experiments",
    tag: "PROTOCOL LAB",
    desc: "Define variables, controls, hypotheses, and repeatable lab protocols before stepping to the bench.",
    href: "/experiment-lab"
  },
  {
    num: "05",
    title: "Lab Report & PDF",
    tag: "EXPORT READY",
    desc: "Log trial readings, verify calculations, and export clean printable lab sheets with zero layout clutter.",
    href: "/templates/printable-lab-report-template"
  },
  {
    num: "06",
    title: "Download Resources",
    tag: "WORKSHEETS",
    desc: "Grab structured worksheets, data tables, and templates built for fast classroom and lab prep.",
    href: "/templates"
  },
  {
    num: "07",
    title: "Solver Studio",
    tag: "63 SOLVERS",
    desc: "Run 63 deterministic physics, chemistry, thermodynamics, optics, and engineering solvers live.",
    href: "/studio"
  }
];

const QUICK_LINKS = [
  { id: "molarity" as CalcKey, code: "01", name: "Molarity Calculator", href: "/calculators/molarity-calculator" },
  { id: "density" as CalcKey, code: "02", name: "Density Calculator", href: "/calculators/density-calculator" },
  { id: "force" as CalcKey, code: "03", name: "Force Calculator", href: "/calculators/force-calculator" },
  { id: "projectile" as CalcKey, code: "04", name: "Projectile Motion Calculator", href: "/calculators/projectile-motion-calculator" }
];

export default function FlagshipHomeClient({ totalCalculators = 130 }: { totalCalculators?: number }) {
  const [activeCalc, setActiveCalc] = useState<CalcKey>("molarity");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const [moles, setMoles] = useState("0.5");
  const [volume, setVolume] = useState("0.25");
  const [volUnit, setVolUnit] = useState<"L" | "mL">("L");
  const [mass, setMass] = useState("120");
  const [rhoVol, setRhoVol] = useState("40");
  const [fMass, setFMass] = useState("12");
  const [fAcc, setFAcc] = useState("3.5");
  const [v0, setV0] = useState("20");
  const [angle, setAngle] = useState("45");

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2200);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 30);
    }
  }, [searchOpen]);

  const liveResult = useMemo(() => {
    if (activeCalc === "molarity") {
      const n = parseFloat(moles);
      const rawV = parseFloat(volume);
      const v = volUnit === "mL" ? rawV / 1000 : rawV;
      if (!n || !v || v <= 0) {
        return { label: "Molarity", main: "—", unit: "mol/L (M)", formula: "M = n / V" };
      }
      const res = (n / v).toFixed(2);
      return {
        label: "Molarity",
        main: res,
        unit: "mol/L (M)",
        formula: `M = ${n} mol / ${v} L = ${res} M`
      };
    }
    if (activeCalc === "density") {
      const m = parseFloat(mass);
      const v = parseFloat(rhoVol);
      if (!m || !v || v <= 0) {
        return { label: "Density", main: "—", unit: "g/cm³", formula: "ρ = m / V" };
      }
      const res = (m / v).toFixed(2);
      return {
        label: "Density",
        main: res,
        unit: "g/cm³",
        formula: `ρ = ${m} g / ${v} cm³ = ${res} g/cm³`
      };
    }
    if (activeCalc === "force") {
      const m = parseFloat(fMass);
      const a = parseFloat(fAcc);
      if (isNaN(m) || isNaN(a)) {
        return { label: "Net Force", main: "—", unit: "N", formula: "F = m × a" };
      }
      const res = (m * a).toFixed(2);
      return {
        label: "Net Force",
        main: res,
        unit: "N",
        formula: `F = ${m} kg × ${a} m/s² = ${res} N`
      };
    }
    const v = parseFloat(v0);
    const deg = parseFloat(angle);
    if (isNaN(v) || isNaN(deg)) {
      return { label: "Range", main: "—", unit: "m", formula: "R = (v² sin 2θ) / g" };
    }
    const r = ((v * v * Math.sin((2 * deg * Math.PI) / 180)) / 9.81).toFixed(2);
    return {
      label: "Range",
      main: r,
      unit: "m",
      formula: `R = (${v}² × sin ${2 * deg}°) / 9.81 = ${r} m`
    };
  }, [activeCalc, moles, volume, volUnit, mass, rhoVol, fMass, fAcc, v0, angle]);

  const saveToHistory = () => {
    if (liveResult.main === "—") return;
    const item: HistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tool: liveResult.label,
      formula: liveResult.formula,
      output: `${liveResult.main} ${liveResult.unit}`
    };
    setHistory((prev) => [item, ...prev.slice(0, 3)]);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(`${liveResult.formula} (${liveResult.main} ${liveResult.unit})`)
        .catch(() => {});
    }
    showToast("Result copied & logged to session history");
  };

  const applyPreset = (preset: "lab_acid" | "water_block" | "cannon_45") => {
    if (preset === "lab_acid") {
      setActiveCalc("molarity");
      setMoles("0.5");
      setVolume("250");
      setVolUnit("mL");
      showToast("Preset applied: 0.5 mol in 250 mL");
    } else if (preset === "water_block") {
      setActiveCalc("density");
      setMass("500");
      setRhoVol("500");
      showToast("Preset applied: Water reference block");
    } else {
      setActiveCalc("projectile");
      setV0("25");
      setAngle("45");
      showToast("Preset applied: 45° optimal range launch");
    }
  };

  const filteredTasks = TASKS.filter(
    (t) =>
      !query.trim() ||
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      t.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#040711] text-[#f8fafc] selection:bg-fuchsia-500/30">
      <section className="relative overflow-hidden border-b border-cyan-400/15 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.24),transparent_48%),radial-gradient(circle_at_15%_20%,rgba(124,58,237,0.28),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.18),transparent_55%)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/35 bg-fuchsia-500/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan-200 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              ALH COMMAND LAB • {totalCalculators}{' '}PRECISION CALCULATORS &amp; SOLVERS &amp; LAB WORKSPACE
            </div>

            <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl sm:leading-[1.04]">
              Build the reasoning behind your{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                science work.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              High-velocity numerical solving, verified SI unit checks, experiment protocols, and printable lab sheets in one sharp scientific command deck.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/calculators"
                className="rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-fuchsia-600/30 transition hover:scale-[1.02] hover:brightness-110"
              >
                Launch Calculator Deck →
              </Link>
              <Link
                href="/experiment-lab"
                className="rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-5 py-3 text-sm font-bold text-cyan-200 transition hover:bg-cyan-400/20"
              >
                Build Experiment Plan
              </Link>
              <Link href="/biology" className="rounded-xl border border-emerald-400/50 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 px-5 py-2.5 text-sm font-semibold text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.16)] transition hover:border-emerald-300/70 hover:bg-emerald-500/30"><span className="inline-flex items-center gap-1.5"><SectionIcon name="biology" className="h-3.5 w-3.5" framed={false} /><span>Biology System</span></span></Link><Link href="/advance-labs" className="rounded-xl border border-cyan-400/55 bg-gradient-to-r from-cyan-500/25 to-indigo-500/25 px-5 py-2.5 text-sm font-semibold text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.2)] transition hover:border-cyan-300 hover:bg-cyan-500/35"><span>Advance Tools &amp; Labs</span></Link>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-fuchsia-400/40 hover:bg-white/10"
              >
                Quick Jump (Ctrl+K)
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-[11px] text-slate-400">Instant presets:</span>
              <button
                type="button"
                onClick={() => applyPreset("lab_acid")}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                0.5 mol / 250 mL
              </button>
              <button
                type="button"
                onClick={() => applyPreset("water_block")}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                Water Density (500g)
              </button>
              <button
                type="button"
                onClick={() => applyPreset("cannon_45")}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                45° Range (25 m/s)
              </button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
              <div className="rounded-xl border border-white/10 bg-[#0b1124]/80 px-3.5 py-3">
                <div className="font-mono text-lg font-black text-cyan-300">{totalCalculators}</div>
                <div className="text-[11px] text-slate-400">Precision Calculators</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0b1124]/80 px-3.5 py-3">
                <div className="font-mono text-lg font-black text-fuchsia-300">SI Guard</div>
                <div className="text-[11px] text-slate-400">Unit &amp; Formula Checks</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0b1124]/80 px-3.5 py-3">
                <div className="font-mono text-lg font-black text-emerald-300">Lab PDF</div>
                <div className="text-[11px] text-slate-400">Clean Printable Sheets</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-cyan-400/25 bg-[#0b1124]/95 p-5 shadow-2xl shadow-black/70 ring-1 ring-white/5 backdrop-blur">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-extrabold tracking-wider text-white uppercase">
                  Quick Workspace
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  READY
                </span>
              </div>

              <div className="space-y-2">
                {QUICK_LINKS.map((item) => {
                  const active = activeCalc === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 transition ${
                        active
                          ? "border-cyan-400/60 bg-gradient-to-r from-violet-600/20 to-cyan-500/15 text-white shadow-sm shadow-cyan-500/20"
                          : "border-white/5 bg-[#070b17] text-slate-300 hover:border-white/20"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveCalc(item.id)}
                        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                      >
                        <span className="font-mono text-xs font-bold text-cyan-300">{item.code}</span>
                        <span className="truncate text-sm font-bold">{item.name}</span>
                      </button>
                      <Link
                        href={item.href}
                        aria-label={`Open ${item.name}`}
                        className="shrink-0 text-xs font-bold text-cyan-300 hover:underline"
                      >
                        ↗
                      </Link>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-cyan-400/25 bg-[#060913] p-4">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[11px] text-cyan-300">{liveResult.formula}</span>
                  <div className="flex items-center gap-1.5">
                    {activeCalc === "molarity" && (
                      <button
                        type="button"
                        onClick={() => setVolUnit((u) => (u === "L" ? "mL" : "L"))}
                        className="rounded border border-cyan-400/35 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-200"
                      >
                        Unit: {volUnit}
                      </button>
                    )}
                    <span className="rounded bg-fuchsia-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-fuchsia-200">
                      LIVE
                    </span>
                  </div>
                </div>

                {activeCalc === "molarity" && (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[10px] font-medium text-slate-400">
                      Moles (mol)
                      <input
                        value={moles}
                        onChange={(e) => setMoles(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/10 bg-[#0d1428] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                    <label className="text-[10px] font-medium text-slate-400">
                      Volume ({volUnit})
                      <input
                        value={volume}
                        onChange={(e) => setVolume(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/10 bg-[#0d1428] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                  </div>
                )}
                {activeCalc === "density" && (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[10px] font-medium text-slate-400">
                      Mass (g)
                      <input
                        value={mass}
                        onChange={(e) => setMass(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/10 bg-[#0d1428] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                    <label className="text-[10px] font-medium text-slate-400">
                      Volume (cm³)
                      <input
                        value={rhoVol}
                        onChange={(e) => setRhoVol(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/10 bg-[#0d1428] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                  </div>
                )}
                {activeCalc === "force" && (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[10px] font-medium text-slate-400">
                      Mass (kg)
                      <input
                        value={fMass}
                        onChange={(e) => setFMass(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/10 bg-[#0d1428] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                    <label className="text-[10px] font-medium text-slate-400">
                      Accel (m/s²)
                      <input
                        value={fAcc}
                        onChange={(e) => setFAcc(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/10 bg-[#0d1428] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                  </div>
                )}
                {activeCalc === "projectile" && (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[10px] font-medium text-slate-400">
                      Velocity (m/s)
                      <input
                        value={v0}
                        onChange={(e) => setV0(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/10 bg-[#0d1428] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                    <label className="text-[10px] font-medium text-slate-400">
                      Angle (deg)
                      <input
                        value={angle}
                        onChange={(e) => setAngle(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-white/10 bg-[#0d1428] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-cyan-400"
                      />
                    </label>
                  </div>
                )}

                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                  <div>
                    <span className="block text-[10px] text-slate-400">Computed Output</span>
                    <span className="font-mono text-lg font-black text-cyan-300">
                      {liveResult.main}{" "}
                      <span className="text-xs font-normal text-slate-400">{liveResult.unit}</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={saveToHistory}
                    className="rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-bold text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/20"
                  >
                    Copy &amp; Log
                  </button>
                </div>

                {history.length > 0 && (
                  <div className="mt-3 border-t border-white/10 pt-2.5">
                    <div className="mb-1.5 font-mono text-[10px] text-slate-400 uppercase">
                      Recent Session Runs
                    </div>
                    <div className="space-y-1">
                      {history.map((h) => (
                        <div
                          key={h.id}
                          className="flex items-center justify-between rounded bg-[#0c1324] px-2 py-1 font-mono text-[10px] text-slate-300"
                        >
                          <span className="truncate">{h.formula}</span>
                          <span className="ml-2 shrink-0 font-bold text-emerald-300">{h.output}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/calculators"
                className="mt-4 flex items-center justify-between pt-1 text-xs font-bold text-cyan-300 hover:text-cyan-200"
              >
                <span>Explore {totalCalculators} calculators & Studio</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">
              Task-First Architecture
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Start with the task in front of you.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Built for speed, accuracy, and lab execution—jump straight into equations, protocols, or printable reports without friction.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTasks.map((card) => (
            <Link
              key={card.num}
              href={card.href}
              className="group rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1428] to-[#080d1b] p-6 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-950/40"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg border border-fuchsia-400/25 bg-fuchsia-500/15 px-2.5 py-1 font-mono text-xs font-extrabold text-fuchsia-200">
                  {card.num} • {card.tag}
                </span>
                <span className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-cyan-300">
                  →
                </span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-white group-hover:text-cyan-300">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-cyan-400/25 bg-gradient-to-r from-[#0c1328] via-[#090f20] to-[#120b24] p-6 shadow-xl sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Android App • ScienceCalcHub.apk
            </div>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Install the <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">ScienceCalcHub Android APK</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Download the signed Android APK directly and run the full dark command-center calculator and lab workspace on your device.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/downloads/ScienceCalcHub.apk"
              download="ScienceCalcHub.apk"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-fuchsia-600/25 transition hover:brightness-110"
            >
              <span>Download APK</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      {toast && (
        <div className="fixed bottom-6 left-5 z-50 rounded-xl border border-cyan-400/40 bg-[#0d152a] px-4 py-2.5 text-xs font-bold text-cyan-200 shadow-xl">
          ✓ {toast}
        </div>
      )}

      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-2xl border border-cyan-400/35 bg-[#0c1222] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <input
                ref={searchInputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search calculators, formulas, lab reports..."
                className="w-full bg-transparent text-sm text-white outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="ml-2 text-xs text-slate-400 hover:text-white"
              >
                ESC
              </button>
            </div>
            <div className="mt-3 space-y-1.5">
              {filteredTasks.map((t) => (
                <Link
                  key={t.num}
                  href={t.href}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
                >
                  <span>
                    <strong className="mr-2 font-mono text-xs text-cyan-300">{t.num}</strong>
                    {t.title}
                  </span>
                  <span className="text-xs text-slate-400">Open →</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
