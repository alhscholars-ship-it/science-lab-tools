'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

const FIXED_PRICES_PKR = {
  student_pro: { monthly: 860, yearly: 6800, label: 'Student Pro' },
  teacher_pro: { monthly: 1950, yearly: 15500, label: 'Teacher Pro' },
} as const;

export default function CheckoutPkClientPage() {
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState<'student_pro' | 'teacher_pro'>('student_pro');
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [provider, setProvider] = useState<'jazzcash' | 'easypaisa' | 'meezan_transfer'>('jazzcash');
  const [referenceId, setReferenceId] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fixedAmountPkr = useMemo(() => FIXED_PRICES_PKR[plan][cycle], [plan, cycle]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const cleanEmail = email.trim().toLowerCase();
    const cleanTid = referenceId.trim();

    if (!/^[a-z0-9._%+-]+@gmail\.com$/i.test(cleanEmail)) {
      setError('Sirf valid @gmail.com address enter karein.');
      return;
    }
    if (cleanTid.length < 4) {
      setError('Valid Transaction ID (TID) enter karein.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/payments/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          provider,
          planRequested: plan,
          billingCycle: cycle,
          amountPkr: fixedAmountPkr,
          referenceId: cleanTid,
          proofUrl: proofUrl.trim() || undefined,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || 'Payment proof submit nahi ho saka.');
        return;
      }
      setMessage(
        `TID submit ho gayi (Fixed Rs. ${fixedAmountPkr}). Manual approval ke baad /admin se unlock hoga.`
      );
      setReferenceId('');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-6 px-4 py-10 text-slate-100">
      <div>
        <h1 className="text-3xl font-bold text-white">Checkout — Pakistan (PKR)</h1>
        <p className="mt-1 text-sm text-slate-400">
          Fixed PKR pricing · JazzCash: <strong>03018017905</strong> · Easypaisa: <strong>03151666112</strong>
        </p>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <div>
          <label className="block text-xs font-semibold text-slate-300">Gmail Address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@gmail.com"
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-300">Plan</label>
            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value as 'student_pro' | 'teacher_pro')}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white"
            >
              <option value="student_pro">Student Pro (Rs. 860/mo · Rs. 6,800/yr)</option>
              <option value="teacher_pro">Teacher Pro (Rs. 1,950/mo · Rs. 15,500/yr)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300">Billing Cycle</label>
            <select
              value={cycle}
              onChange={(e) => setCycle(e.target.value as 'monthly' | 'yearly')}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white"
            >
              <option value="monthly">Monthly (Fixed PKR)</option>
              <option value="yearly">Yearly (Fixed PKR)</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-300">Payment Method</label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value as 'jazzcash' | 'easypaisa' | 'meezan_transfer')}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white"
            >
              <option value="jazzcash">JazzCash (03018017905)</option>
              <option value="easypaisa">Easypaisa (03151666112)</option>
              <option value="meezan_transfer">Meezan Bank Transfer</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300">Fixed Amount (PKR)</label>
            <input
              type="text"
              readOnly
              value={`Rs. ${fixedAmountPkr}`}
              className="mt-1 w-full rounded-xl border border-cyan-500/40 bg-slate-950 px-3.5 py-2.5 font-semibold text-cyan-300"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300">Transaction ID (TID / Ref)</label>
          <input
            type="text"
            required
            value={referenceId}
            onChange={(e) => setReferenceId(e.target.value)}
            placeholder="e.g. 12345678901"
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300">Receipt / Screenshot URL (Optional)</label>
          <input
            type="url"
            value={proofUrl}
            onChange={(e) => setProofUrl(e.target.value)}
            placeholder="https://..."
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-cyan-600 py-3 text-sm font-semibold text-white hover:bg-cyan-500 disabled:opacity-50"
        >
          {loading ? 'Submitting...' : `Submit Payment Proof (Rs. ${fixedAmountPkr})`}
        </button>

        {message && <div className="text-xs text-emerald-300">{message}</div>}
        {error && <div className="text-xs text-rose-300">{error}</div>}
      </form>

      <div className="flex gap-4 text-xs text-cyan-300">
        <Link href="/advance-labs" className="hover:underline">Advance Labs</Link>
        <Link href="/calculators" className="hover:underline">Calculators</Link>
      </div>
    </div>
  );
}
