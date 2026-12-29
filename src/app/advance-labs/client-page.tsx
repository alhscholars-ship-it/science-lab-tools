'use client';

import Link from 'next/link';

const LABS = [
  { href: '/calculators', title: 'Advance Calculators (162+)', desc: 'All calculators unlocked without OTP or payment.' },
  { href: '/experiment-lab', title: 'Physics & Experiment Lab', desc: 'Direct simulation and virtual lab access.' },
  { href: '/calculators/scientific-calculator', title: 'Scientific & Solver Studio', desc: 'Instant calculations with zero sign-in walls.' },
];

export default function AdvanceLabsClientPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 text-slate-100">
      <div className="space-y-2">
        <span className="inline-flex rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
          Free For Everyone · No Gmail OTP · No Paid Lock
        </span>
        <h1 className="text-3xl font-bold text-white">Advance Tools & Labs</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {LABS.map((lab) => (
          <Link key={lab.href} href={lab.href} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 hover:border-cyan-500/60">
            <h2 className="text-lg font-semibold text-white">{lab.title}</h2>
            <p className="mt-2 text-sm text-slate-300">{lab.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
