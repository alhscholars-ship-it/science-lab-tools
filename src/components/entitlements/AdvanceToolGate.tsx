'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { EntitlementSnapshot } from '@/lib/entitlements/types';

interface AdvanceToolGateProps {
  toolSlug: string;
  toolTitle: string;
  children: React.ReactNode;
}

export function AdvanceToolGate({
  toolSlug,
  toolTitle,
  children,
}: AdvanceToolGateProps) {
  const [email, setEmail] = useState('');
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<EntitlementSnapshot | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unlockedForRun, setUnlockedForRun] = useState(false);

  async function checkOrConsume(consume: boolean) {
    setLoading(true);
    setError(null);
    try {
      const targetEmail = (signedInEmail ?? email).trim().toLowerCase();
      if (!targetEmail) {
        throw new Error('Trial ya Paid access ke liye apna @gmail.com address enter karein.');
      }
      if (!targetEmail.endsWith('@gmail.com')) {
        throw new Error('Sirf @gmail.com address allowed hai.');
      }

      const res = await fetch('/api/entitlements/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: targetEmail,
          toolSlug,
          isAdvanceTool: true,
          consume,
        }),
      });

      const data = (await res.json()) as EntitlementSnapshot & { error?: string; isOwner?: boolean };
      if (!res.ok && res.status !== 402) {
        throw new Error(data.error || 'Entitlement check failed');
      }

      setSignedInEmail(targetEmail);
      setSnapshot(data);

      if (data.access === 'subscribed' || data.access === 'trial_allowed' || data.isOwner) {
        setUnlockedForRun(true);
      } else {
        setUnlockedForRun(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error checking access');
    } finally {
      setLoading(false);
    }
  }

  const badgeText =
    Boolean((snapshot as { isOwner?: boolean; plan?: string } | null)?.isOwner || String(snapshot?.plan) === "owner")
      ? 'Owner Free Access'
      : snapshot?.access === 'subscribed'
        ? `Active: ${snapshot.plan}`
        : `Trials Left: ${snapshot?.remainingTrials ?? 3}/3`;

  return (
    <div className="space-y-4 rounded-2xl border border-cyan-400/30 bg-slate-900/85 p-5 text-slate-100 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">{toolTitle} (Advance Tool)</h2>
          <p className="text-xs text-slate-300">
            Gmail zaroori hai · 3 free trials (baghair form) · Phir Paid upgrade form.
          </p>
        </div>
        <span className="rounded-full border border-cyan-400/40 bg-slate-950/70 px-3 py-1 text-xs font-semibold text-cyan-200">
          {badgeText}
        </span>
      </div>

      {!signedInEmail ? (
        <div className="flex flex-wrap gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="apna@gmail.com"
            className="min-w-[220px] flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder:text-slate-400"
          />
          <button
            type="button"
            disabled={loading}
            onClick={() => void checkOrConsume(false)}
            className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500 disabled:opacity-50"
          >
            {loading ? 'Checking...' : 'Verify Gmail & Start Trial'}
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-xs text-slate-200">
          <span>
            Verified Gmail: <strong className="text-white">{signedInEmail}</strong>
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => void checkOrConsume(true)}
              className="rounded bg-cyan-600 px-3 py-1.5 font-semibold text-white hover:bg-cyan-500 disabled:opacity-50"
            >
              {loading ? 'Running...' : 'Run Tool (Consume 1 Trial)'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSignedInEmail(null);
                setSnapshot(null);
                setUnlockedForRun(false);
              }}
              className="rounded border border-slate-600 px-2.5 py-1.5 text-slate-200 hover:bg-slate-800"
            >
              Switch Gmail
            </button>
          </div>
        </div>
      )}

      {error && <p className="text-sm font-medium text-rose-400">{error}</p>}

      {snapshot?.access === 'upgrade_required' && (
        <div className="rounded-lg border border-amber-400/60 bg-amber-950/60 p-4 text-sm text-amber-100">
          <p className="font-semibold text-amber-200">3 Free Trials Complete</p>
          <p className="mt-1 text-slate-200">
            Unlimited access ke liye Paid upgrade form open karein (Student Pro $2.99/mo / Teacher Pro $7.99/mo).
          </p>
          <Link
            href="/checkout/pk"
            className="mt-3 inline-block rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
          >
            Open Paid Upgrade Form
          </Link>
        </div>
      )}

      {unlockedForRun && <div className="pt-2">{children}</div>}
    </div>
  );
}
