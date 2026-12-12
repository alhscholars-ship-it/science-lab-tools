"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import AskScienceAiDrawer from "./AskScienceAiDrawer";

type CalcKey = "molarity" | "density" | "force" | "projectile";
type HistoryItem = { id: string; tool: string; formula: string; output: string };

const TASKS = [
  { num: "01", title: "Calculate", desc: "Solve chemistry, physics, and lab equations with instant SI unit checks and step-by-step reasoning.", href: "/calculators" },
  { num: "02", title: "Study Formulas", desc: "Review core equations, symbols, constants, and dimensional relationships in one structured hub.", href: "/formulas" },
  { num: "03", title: "Write Reports", desc: "Structure observations, methods, error analysis, and conclusions cleanly for practical work.", href: "/lab-reports" },
  { num: "04", title: "Plan Experiments", desc: "Define variables, controls, hypotheses, and repeatable lab protocols before entering the bench.", href: "/experiment-lab" },
  { num: "05", title: "Lab Report & PDF", desc: "Log trial readings, verify calculations, and export clean printable lab sheets without orphan layouts.", href: "/templates/printable-lab-report-template" },
  { num: "06", title: "Download Resources", desc: "Grab structured worksheets, data tables, and templates built for fast classroom and lab prep.", href: "/templates" }
];

const QUICK_LINKS = [
  { id: "molarity" as CalcKey, code: "01", name: "Molarity Calculator", href: "/calculators/molarity-calculator" },
  { id: "density" as CalcKey, code: "02", name: "Density Calculator", href: "/calculators/density-calculator" },
  { id: "force" as CalcKey, code: "03", name: "Force Calculator", href: "/calculators/force-calculator" },
  { id: "projectile" as CalcKey, code: "04", name: "Projectile Motion Calculator", href: "/calculators/projectile-motion-calculator" }
];

export default function FlagshipHomeClient() {
  const [activeCalc, setActiveCalc] = useState<CalcKey>("molarity");
  const [aiOpen, setAiOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
        setAiOpen(false);
        setMobileMenuOpen(false);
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
      if (!n || !v || v <= 0) return { label: "Molarity", main: "—", unit: "mol/L (M)", formula: "M = n / V" };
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
      if (!m || !v || v <= 0) return { label: "Density", main: "—", unit: "g/cm³", formula: "ρ = m / V" };
      const res = (m / v).toFixed(2);
      return { label: "Density", main: res, unit: "g/cm³", formula: `ρ = ${m} g / ${v} cm³ = ${res} g/cm³` };
    }
    if (activeCalc === "force") {
      const m = parseFloat(fMass);
      const a = parseFloat(fAcc);
      if (isNaN(m) || isNaN(a)) return { label: "Net Force", main: "—", unit: "N", formula: "F = m × a" };
      const res = (m * a).toFixed(2);
      return { label: "Net Force", main: res, unit: "N", formula: `F = ${m} kg × ${a} m/s² = ${res} N` };
    }
    const v = parseFloat(v0);
    const deg = parseFloat(angle);
    if (isNaN(v) || isNaN(deg)) return { label: "Range", main: "—", unit: "m", formula: "R = (v² sin 2θ) / g" };
    const r = ((v * v * Math.sin((2 * deg * Math.PI) / 180)) / 9.81).toFixed(2);
    return { label: "Range", main: r, unit: "m", formula: `R = (${v}² × sin ${2 * deg}°) / 9.81 = ${r} m` };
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
      navigator.clipboard.writeText(`${liveResult.formula} (${liveResult.main} ${liveResult.unit})`).catch(() => {});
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
    (t) => !query.trim() || t.title.toLowerCase().includes(query.toLowerCase()) || t.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#060913] text-[#f8fafc] selection:bg-violet-500/30">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060913]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-400 text-sm font-black text-white shadow-lg shadow-violet-600/30">
              ALH
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-tight text-white">ALH Science Hub</span>
              <span className="block font-mono text-[10px] tracking-widest text-cyan-300/80 uppercase">Think • Test • Explain</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 text-xs font-medium text-slate-300 lg:flex">
            <Link href="/calculators" className="transition hover:text-cyan-300">Calculate</Link>
            <Link href="/formulas" className="transition hover:text-cyan-300">Study Formulas</Link>
            <Link href="/lab-reports" className="transition hover:text-cyan-300">Write Reports</Link>
            <Link href="/experiment-lab" className="transition hover:text-cyan-300">Plan Experiments</Link>
            <Link href="/templates/printable-lab-report-template" className="transition hover:text-cyan-300">Lab Report &amp; PDF</Link>
            <Link href="/templates" className="transition hover:text-cyan-300">Download Resources</Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open command search"
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/40"
            >
              <span>Search</span>
              <kbd className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">⌘K</kbd>
            </button>
            <Link
              href="/ai-tools"
              className="hidden rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-cyan-500/20 sm:inline-flex"
            >
              AI Lab
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-white lg:hidden"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#090e1c] px-4 py-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-200">
              <Link href="/calculators" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Calculate</Link>
              <Link href="/formulas" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Study Formulas</Link>
              <Link href="/lab-reports" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Write Reports</Link>
              <Link href="/experiment-lab" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Plan Experiments</Link>
              <Link href="/templates/printable-lab-report-template" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Lab Report &amp; PDF</Link>
              <Link href="/templates" onClick={() => setMobileMenuOpen(false)} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Download Resources</Link>
            </div>
          </div>
        )}
      </header>

      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(34,211,238,0.14),transparent_55%)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              ALH Science Workspace • 94+ Precision Tools
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.06]">
              Build the reasoning behind your{" "}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                science work.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Move from formula selection to experiment planning and report writing in one aggressive, high-precision workspace engineered for practical science.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/calculators"
                className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-600/30 transition hover:brightness-110"
              >
                Open calculator workspace →
              </Link>
              <Link
                href="/experiment-lab"
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/40 hover:bg-white/10"
              >
                Build an experiment plan
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-[11px] text-slate-400">Try instant presets:</span>
              <button type="button" onClick={() => applyPreset("lab_acid")} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-200 transition hover:border-cyan-400/40">
                0.5 mol / 250 mL
              </button>
              <button type="button" onClick={() => applyPreset("water_block")} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-200 transition hover:border-cyan-400/40">
                Water Density (500g)
              </button>
              <button type="button" onClick={() => applyPreset("cannon_45")} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-200 transition hover:border-cyan-400/40">
                45° Range (25 m/s)
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#0d1326]/95 p-5 shadow-2xl shadow-black/60 backdrop-blur">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold tracking-wider text-slate-200 uppercase">Quick Workspace</span>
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
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveCalc(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveCalc(item.id);
                        }
                      }}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 transition ${
                        active
                          ? "border-cyan-400/50 bg-cyan-400/10 text-white"
                          : "border-white/5 bg-[#080c18] text-slate-300 hover:border-white/15"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-cyan-300">{item.code}</span>
                        <span className="text-sm font-semibold">{item.name}</span>
                      </div>
                      <Link href={item.href} onClick={(e) => e.stopPropagation()} className="text-xs text-cyan-300 hover:underline">
                        ↗
                      </Link>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-cyan-400/20 bg-[#070b14] p-4">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[11px] text-cyan-300">{liveResult.formula}</span>
                  <div className="flex items-center gap-1.5">
                    {activeCalc === "molarity" && (
                      <button
                        type="button"
                        onClick={() => setVolUnit((u) => (u === "L" ? "mL" : "L"))}
                        className="rounded border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200"
                      >
                        Unit: {volUnit}
                      </button>
                    )}
                    <span className="rounded bg-violet-500/20 px-2 py-0.5 font-mono text-[10px] text-violet-200">LIVE</span>
                  </div>
                </div>

                {activeCalc === "molarity" && (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[10px] text-slate-400">
                      Moles (mol)
                      <input value={moles} onChange={(e) => setMoles(e.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-[#0e1529] px-2.5 py-1.5 font-mono text-xs text-white" />
                    </label>
                    <label className="text-[10px] text-slate-400">
                      Volume ({volUnit})
                      <input value={volume} onChange={(e) => setVolume(e.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-[#0e1529] px-2.5 py-1.5 font-mono text-xs text-white" />
                    </label>
                  </div>
                )}
                {activeCalc === "density" && (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[10px] text-slate-400">
                      Mass (g)
                      <input value={mass} onChange={(e) => setMass(e.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-[#0e1529] px-2.5 py-1.5 font-mono text-xs text-white" />
                    </label>
                    <label className="text-[10px] text-slate-400">
                      Volume (cm³)
                      <input value={rhoVol} onChange={(e) => setRhoVol(e.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-[#0e1529] px-2.5 py-1.5 font-mono text-xs text-white" />
                    </label>
                  </div>
                )}
                {activeCalc === "force" && (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[10px] text-slate-400">
                      Mass (kg)
                      <input value={fMass} onChange={(e) => setFMass(e.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-[#0e1529] px-2.5 py-1.5 font-mono text-xs text-white" />
                    </label>
                    <label className="text-[10px] text-slate-400">
                      Accel (m/s²)
                      <input value={fAcc} onChange={(e) => setFAcc(e.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-[#0e1529] px-2.5 py-1.5 font-mono text-xs text-white" />
                    </label>
                  </div>
                )}
                {activeCalc === "projectile" && (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[10px] text-slate-400">
                      Velocity (m/s)
                      <input value={v0} onChange={(e) => setV0(e.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-[#0e1529] px-2.5 py-1.5 font-mono text-xs text-white" />
                    </label>
                    <label className="text-[10px] text-slate-400">
                      Angle (deg)
                      <input value={angle} onChange={(e) => setAngle(e.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-[#0e1529] px-2.5 py-1.5 font-mono text-xs text-white" />
                    </label>
                  </div>
                )}

                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                  <div>
                    <span className="block text-[10px] text-slate-400">Computed Output</span>
                    <span className="font-mono text-lg font-extrabold text-cyan-300">
                      {liveResult.main} <span className="text-xs font-normal text-slate-400">{liveResult.unit}</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={saveToHistory}
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
                  >
                    Copy &amp; Log
                  </button>
                </div>

                {history.length > 0 && (
                  <div className="mt-3 border-t border-white/10 pt-2.5">
                    <div className="mb-1.5 font-mono text-[10px] text-slate-400 uppercase">Recent Session Runs</div>
                    <div className="space-y-1">
                      {history.map((h) => (
                        <div key={h.id} className="flex items-center justify-between rounded bg-[#0c1324] px-2 py-1 font-mono text-[10px] text-slate-300">
                          <span className="truncate">{h.formula}</span>
                          <span className="ml-2 shrink-0 font-bold text-emerald-300">{h.output}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link href="/calculators" className="mt-4 flex items-center justify-between pt-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200">
                <span>Explore all 94 calculators</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">Task-First Architecture</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Start with the task in front of you.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            The platform is organized around what a learner needs to do next, rather than forcing every problem into a single tool box.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTasks.map((card) => (
            <Link
              key={card.num}
              href={card.href}
              className="group rounded-2xl border border-white/10 bg-[#0c1222] p-6 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-[#101830]"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-violet-500/15 px-2.5 py-1 font-mono text-xs font-bold text-violet-300">
                  {card.num}
                </span>
                <span className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-cyan-300">→</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-white group-hover:text-cyan-300">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {toast && (
        <div className="fixed bottom-20 left-5 z-50 rounded-xl border border-cyan-400/40 bg-[#0d152a] px-4 py-2.5 text-xs font-semibold text-cyan-200 shadow-xl">
          ✓ {toast}
        </div>
      )}

      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-2xl border border-cyan-400/30 bg-[#0c1222] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <input
                ref={searchInputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search calculators, formulas, lab reports..."
                className="w-full bg-transparent text-sm text-white outline-none"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="ml-2 text-xs text-slate-400 hover:text-white">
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
                  <span><strong className="mr-2 font-mono text-xs text-cyan-300">{t.num}</strong>{t.title}</span>
                  <span className="text-xs text-slate-400">Open →</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setAiOpen(true)}
        className="fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full border border-cyan-300/30 bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-cyan-500/25 transition hover:scale-[1.03]"
      >
        <span>✦</span>
        <span>Ask Science AI</span>
      </button>

      <AskScienceAiDrawer open={aiOpen} onClose={() => setAiOpen(false)} />
    </div>
  );
}
