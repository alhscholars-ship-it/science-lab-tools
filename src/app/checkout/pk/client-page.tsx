'use client';

import Link from 'next/link';

export default function PkCheckoutClientPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-slate-100">
      <div className="inline-flex rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
        100% Free Access
      </div>
      <h1 className="text-2xl font-bold text-white">All Calculators & Advance Labs Are Free</h1>
      <p className="text-sm text-slate-300">
        Paid plans, JazzCash/Easypaisa checkout, aur Gmail OTP locks ab khatam kar diye gaye hain. Sab tools bina login ke open hain.
      </p>
      <div className="flex flex-wrap gap-3 text-sm">
        <Link href="/advance-labs" className="rounded-xl bg-cyan-600 px-4 py-2.5 font-semibold text-white hover:bg-cyan-500">
          Open Advance Labs
        </Link>
        <Link href="/calculators" className="rounded-xl border border-slate-700 px-4 py-2.5 font-semibold text-slate-200 hover:bg-slate-800">
          Browse 162+ Calculators
        </Link>
      </div>
    </div>
  );
}
