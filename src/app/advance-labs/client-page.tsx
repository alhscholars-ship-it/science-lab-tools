'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AdvanceToolGate } from '@/components/entitlements/AdvanceToolGate';

const FLAGSHIP_LABS = [
  {
    slug: 'multi-var-regression-lab',
    title: 'Multi-Variable & Curve-Fitting Regression Lab',
    formula: 'y = a·x² + b·x + c  (±σ uncertainty)',
  },
  {
    slug: 'error-propagation-lab',
    title: 'Mechanics Error Propagation & Pendulum Lab',
    formula: 'Δg = g · √((2ΔT/T)² + (ΔL/L)²)',
  },
  {
    slug: 'quantum-interference-lab',
    title: 'Quantum Wave & Double-Slit Interference Lab',
    formula: 'Δy = λ·L / d',
  },
  {
    slug: 'chemical-kinetics-lab',
    title: 'Chemical Kinetics & Titration Analytics Lab',
    formula: 'rate = k[A]^m[B]^n',
  },
  {
    slug: 'thermodynamics-cycle-lab',
    title: 'Thermodynamics & Heat Transfer Lab',
    formula: 'η = 1 - T_c / T_h',
  },
  {
    slug: 'bilingual-a4-worksheet-studio',
    title: 'Bilingual Urdu/English A4 Exam & Worksheet Studio',
    formula: 'Custom Logo + Answer Key + Multi-Variant',
  },
];

export default function AdvanceLabsPage() {
  const [selectedSlug, setSelectedSlug] = useState(FLAGSHIP_LABS[0].slug);
  const [slopeInput, setSlopeInput] = useState('9.81');
  const [uncertaintyInput, setUncertaintyInput] = useState('0.04');

  const activeLab =
    FLAGSHIP_LABS.find((lab) => lab.slug === selectedSlug) ?? FLAGSHIP_LABS[0];

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Advance Labs &amp; 150+ Tools Hub</h1>
          <p className="text-sm text-gray-600">
            Sab 327 existing calculators 100% free hain. Advance labs mein 3 free trials ke baad Pro plan.
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          <Link href="/checkout/pk" className="rounded-lg border px-3 py-2 font-medium">
            PK Checkout
          </Link>
          <Link href="/admin/payments" className="rounded-lg border px-3 py-2 font-medium">
            Admin Panel
          </Link>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FLAGSHIP_LABS.map((lab) => {
          const isSelected = lab.slug === activeLab.slug;
          return (
            <button
              key={lab.slug}
              type="button"
              onClick={() => setSelectedSlug(lab.slug)}
              className={`rounded-xl border p-4 text-left transition ${
                isSelected ? 'border-black bg-gray-50' : 'hover:border-gray-400'
              }`}
            >
              <div className="text-sm font-semibold">{lab.title}</div>
              <div className="mt-1 font-mono text-xs text-gray-600">{lab.formula}</div>
            </button>
          );
        })}
      </div>

      <AdvanceToolGate toolSlug={activeLab.slug} toolTitle={activeLab.title}>
        <div className="space-y-4 rounded-lg border bg-white p-4">
          <div className="text-xs font-mono text-gray-500">
            Active Lab: {activeLab.slug} · {activeLab.formula}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              Measured Value / Slope
              <input
                type="number"
                step="0.01"
                value={slopeInput}
                onChange={(e) => setSlopeInput(e.target.value)}
                className="mt-1 w-full rounded border px-3 py-1.5 text-sm"
              />
            </label>
            <label className="text-sm">
              Uncertainty (±σ)
              <input
                type="number"
                step="0.01"
                value={uncertaintyInput}
                onChange={(e) => setUncertaintyInput(e.target.value)}
                className="mt-1 w-full rounded border px-3 py-1.5 text-sm"
              />
            </label>
          </div>
          <div className="rounded bg-gray-50 p-3 text-sm font-mono">
            Result: {slopeInput} ± {uncertaintyInput} (Relative Error:{' '}
            {Number(slopeInput) !== 0
              ? ((Number(uncertaintyInput) / Math.abs(Number(slopeInput))) * 100).toFixed(2)
              : '0.00'}
            %)
          </div>
        </div>
      </AdvanceToolGate>
    </main>
  );
}
