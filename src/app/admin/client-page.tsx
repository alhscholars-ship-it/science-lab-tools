'use client';

import Link from 'next/link';

export default function AdminClientPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-slate-100">
      <h1 className="text-2xl font-bold text-white">Free Mode Active</h1>
      <p className="text-sm text-slate-300">
        Manual payment approvals aur OTP gating disable kar diye gaye hain. Platform ab sab users ke liye free mode mein chal raha hai.
      </p>
      <div className="flex gap-4 text-sm text-cyan-300">
        <Link href="/advance-labs" className="hover:underline">Advance Labs</Link>
        <Link href="/calculators" className="hover:underline">Calculators</Link>
      </div>
    </div>
  );
}
