'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AdvanceToolGate } from '@/components/entitlements/AdvanceToolGate';

interface AdvanceItem {
  slug: string;
  title: string;
  badge: string;
  desc: string;
  modules: string[];
}

const ADVANCE_CALCULATORS: AdvanceItem[] = [
  {
    slug: 'nonlinear-curve-fitting-pro',
    title: 'Nonlinear & Multi-Variable Curve Fitting Pro',
    badge: 'Paid Grade',
    desc: 'Weighted regression, residuals, R²/RMSE diagnostics & confidence bands.',
    modules: ['Polynomial / Exp / Power Fit', 'Residual Plot Stats', 'Export Report'],
  },
  {
    slug: 'monte-carlo-error-propagation',
    title: 'Monte Carlo Uncertainty & Error Propagation',
    badge: 'Paid Grade',
    desc: 'Multi-variable combined uncertainty with partial derivatives & 95% CI.',
    modules: ['Partial Derivative Engine', 'Type A + B Uncertainty', 'Lab-Ready Table'],
  },
  {
    slug: 'michaelis-menten-enzyme-solver',
    title: 'Enzyme Kinetics & Hill Equation Pro',
    badge: 'Paid Grade',
    desc: 'Km, Vmax, Lineweaver-Burk, competitive/non-competitive inhibition analysis.',
    modules: ['Km & Vmax Solver', 'Inhibition Modes', 'Turnover (kcat)'],
  },
  {
    slug: 'thermodynamic-cycle-optimizer',
    title: 'Rankine / Brayton / Carnot Cycle Optimizer',
    badge: 'Paid Grade',
    desc: 'Full thermal efficiency, work ratio, entropy generation & heat rejection.',
    modules: ['Carnot / Otto / Diesel', 'Rankine & Brayton', 'Efficiency Matrix'],
  },
];

const ALL_IN_ONE_LABS: AdvanceItem[] = [
  {
    slug: 'all-in-one-bio-lab',
    title: 'Bio Lab (All-in-One)',
    badge: 'All-in-One Lab',
    desc: 'Complete biology research suite — genetics, molecular prep, enzymes & ecology.',
    modules: ['PCR & Tm Annealing', 'Hardy-Weinberg & Chi²', 'Enzyme Kinetics', 'Growth Curves'],
  },
  {
    slug: 'all-in-one-physics-lab',
    title: 'Physics Lab (All-in-One)',
    badge: 'All-in-One Lab',
    desc: 'Complete physics practical suite — mechanics, optics, waves & uncertainty.',
    modules: ['Pendulum & g Error', 'Double-Slit Optics', 'Curve Fitting', 'Circuit Analysis'],
  },
  {
    slug: 'all-in-one-chemistry-lab',
    title: 'Chemistry Lab (All-in-One)',
    badge: 'All-in-One Lab',
    desc: 'Complete chemistry practical suite — kinetics, titration, buffers & thermo.',
    modules: ['Rate Laws & Orders', 'Titration Curves', 'Buffer & pH', 'Enthalpy & ΔG'],
  },
];

export default function AdvanceLabsClientPage() {
  const [mode, setMode] = useState<'calculators' | 'labs'>('labs');
  const [selectedSlug, setSelectedSlug] = useState<string>(ALL_IN_ONE_LABS[0].slug);

  const items = mode === 'labs' ? ALL_IN_ONE_LABS : ADVANCE_CALCULATORS;
  const activeItem = useMemo(
    () => items.find((x) => x.slug === selectedSlug) ?? items[0],
    [items, selectedSlug]
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
            ALH Advance Platform
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Advance Tools &amp; Labs
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Gmail se direct login · Sirf <strong className="text-white">1st trial free</strong> · Uske baad instant Paid unlock.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/checkout/pk"
            className="rounded-lg border border-cyan-400/50 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
          >
            Upgrade / Pay (PK)
          </Link>
          <Link
            href="/experiment-lab"
            className="rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            Free Experiment Lab
          </Link>
        </div>
      </div>

      {/* Only 2 Main Options */}
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            setMode('calculators');
            setSelectedSlug(ADVANCE_CALCULATORS[0].slug);
          }}
          className={`rounded-2xl border p-5 text-left transition ${
            mode === 'calculators'
              ? 'border-cyan-400 bg-cyan-950/40 shadow-[0_0_24px_rgba(34,211,238,0.16)]'
              : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Option 01
            </span>
            <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
              Paid Grade Only
            </span>
          </div>
          <div className="mt-2 text-lg font-bold text-white">Advance Calculators</div>
          <p className="mt-1 text-xs text-slate-300">
            Sirf high-value paid-grade solvers (free calculators repeat nahi honge).
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode('labs');
            setSelectedSlug(ALL_IN_ONE_LABS[0].slug);
          }}
          className={`rounded-2xl border p-5 text-left transition ${
            mode === 'labs'
              ? 'border-emerald-400 bg-emerald-950/40 shadow-[0_0_24px_rgba(16,185,129,0.16)]'
              : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Option 02
            </span>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
              3 All-in-One Labs
            </span>
          </div>
          <div className="mt-2 text-lg font-bold text-white">Advance Labs</div>
          <p className="mt-1 text-xs text-slate-300">
            Bio Lab, Physics Lab &amp; Chemistry Lab — har lab ek complete All-in-One suite hai.
          </p>
        </button>
      </div>

      {/* Cards Grid */}
      <div className={`grid gap-4 ${mode === 'labs' ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {items.map((item) => {
          const isSelected = activeItem.slug === item.slug;
          return (
            <button
              key={item.slug}
              type="button"
              onClick={() => setSelectedSlug(item.slug)}
              className={`flex h-full flex-col justify-between rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? 'border-cyan-400 bg-slate-900 text-white shadow-[0_0_18px_rgba(34,211,238,0.14)]'
                  : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div>
                <span className="inline-block rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                  {item.badge}
                </span>
                <div className="mt-2 text-base font-bold text-white">{item.title}</div>
                <p className="mt-1 text-xs text-slate-400">{item.desc}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.modules.map((mod) => (
                  <span
                    key={mod}
                    className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 text-[10px] text-slate-300"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Gate & Active Workspace */}
      <AdvanceToolGate toolSlug={activeItem.slug} toolTitle={activeItem.title}>
        <div className="rounded-2xl border border-emerald-500/35 bg-slate-950/80 p-5 text-sm text-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-base font-bold text-white">{activeItem.title}</div>
              <p className="mt-0.5 text-xs text-slate-400">{activeItem.desc}</p>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
              Active Workspace
            </span>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {activeItem.modules.map((mod) => (
              <div
                key={mod}
                className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2.5 text-xs font-medium text-slate-200"
              >
                {mod}
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3 text-xs text-slate-400">
            <div>
              JazzCash: <strong className="text-cyan-300">03018017905</strong> · Easypaisa:{' '}
              <strong className="text-emerald-300">03151666112</strong>
            </div>
            <Link href="/checkout/pk" className="font-semibold text-cyan-300 hover:underline">
              Submit Payment &amp; Instant Unlock →
            </Link>
          </div>
        </div>
      </AdvanceToolGate>
    </div>
  );
}
