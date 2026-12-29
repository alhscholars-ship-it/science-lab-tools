'use client';

import Link from 'next/link';

export default function AdminPaymentsClientPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-slate-100">
      <h1 className="text-2xl font-bold text-white">Payments Disabled (Free Platform)</h1>
      <p className="text-sm text-slate-300">
        Koi pending payment queue nahi hai — tamam calculators aur labs free hain.
      </p>
      <Link href="/advance-labs" className="text-sm text-cyan-300 hover:underline">
        Back to Advance Labs
      </Link>
    </div>
  );
}
