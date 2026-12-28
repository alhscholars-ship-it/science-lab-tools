'use client';

import { useState } from 'react';
import { PLAN_PRICING, type BillingCycle, type PaymentProvider, type PlanTier } from '@/lib/entitlements/types';

export default function PakistanCheckoutPage() {
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState<Exclude<PlanTier, 'free'>>('student_pro');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [provider, setProvider] = useState<PaymentProvider>('jazzcash');
  const [referenceId, setReferenceId] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [amountPkr, setAmountPkr] = useState('850');
  const [loading, setLoading] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedUsd =
    billingCycle === 'yearly'
      ? PLAN_PRICING[plan].yearlyUsd
      : PLAN_PRICING[plan].monthlyUsd;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResultMsg(null);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/payments/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          provider,
          planRequested: plan,
          billingCycle,
          amountPkr: Number(amountPkr) || null,
          amountUsdCents: Math.round(selectedUsd * 100),
          referenceId,
          proofUrl: proofUrl || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed');
      }
      setResultMsg(`Request submitted (ID: ${data.payment.id}). Admin verification pending.`);
      setReferenceId('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error submitting payment');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold">Checkout — Pakistan (PKR)</h1>
      <p className="mt-1 text-sm text-gray-600">
        JazzCash, Easypaisa, ya Meezan Bank transfer ke baad TID submit karein.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-xl border p-6">
        <div>
          <label className="block text-sm font-medium">Gmail Address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@gmail.com"
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Plan</label>
            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value as Exclude<PlanTier, 'free'>)}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            >
              <option value="student_pro">Student Pro ($2.99/mo · $24/yr)</option>
              <option value="teacher_pro">Teacher &amp; Academy Pro ($7.99/mo · $69/yr)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Billing Cycle</label>
            <select
              value={billingCycle}
              onChange={(e) => setBillingCycle(e.target.value as BillingCycle)}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            >
              <option value="monthly">Monthly (${PLAN_PRICING[plan].monthlyUsd})</option>
              <option value="yearly">Yearly (${PLAN_PRICING[plan].yearlyUsd})</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Payment Method</label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value as PaymentProvider)}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            >
              <option value="jazzcash">JazzCash</option>
              <option value="easypaisa">Easypaisa</option>
              <option value="meezan_transfer">Meezan Bank Transfer</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Amount Sent (PKR)</label>
            <input
              type="number"
              value={amountPkr}
              onChange={(e) => setAmountPkr(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Transaction ID (TID / Ref)</label>
          <input
            type="text"
            required
            value={referenceId}
            onChange={(e) => setReferenceId(e.target.value)}
            placeholder="e.g. 12345678901"
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Receipt / Screenshot URL (Optional)</label>
          <input
            type="url"
            value={proofUrl}
            onChange={(e) => setProofUrl(e.target.value)}
            placeholder="https://..."
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Submit Payment Proof'}
        </button>

        {resultMsg && <p className="text-sm font-medium text-green-700">{resultMsg}</p>}
        {errorMsg && <p className="text-sm font-medium text-red-600">{errorMsg}</p>}
      </form>
    </main>
  );
}
