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
      const targetEmail = signedInEmail ?? email.trim().toLowerCase();
      if (!targetEmail) {
        throw new Error('Advance tool ke liye Gmail address enter karein.');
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

      const data = (await res.json()) as EntitlementSnapshot & { error?: string };
      if (!res.ok && res.status !== 402) {
        throw new Error(data.error || 'Entitlement check failed');
      }

      setSignedInEmail(targetEmail);
      setSnapshot(data);

      if (data.access === 'subscribed' || data.access === 'trial_allowed') {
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

  return (
    <div className="space-y-4 rounded-xl border p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">{toolTitle} (Advance Tool)</h2>
          <p className="text-xs text-gray-600">
            Gmail login required · Har advance tool mein 3 free trials · Phir Student/Teacher Pro.
          </p>
        </div>
        {snapshot && (
          <span className="rounded-full border px-3 py-1 text-xs font-medium">
            {snapshot.access === 'subscribed'
              ? `Active: ${snapshot.plan}`
              : `Trials Left: ${snapshot.remainingTrials}/3`}
          </span>
        )}
      </div>

      {!signedInEmail ? (
        <div className="flex flex-wrap gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="apna@gmail.com"
            className="min-w-[220px] flex-1 rounded-lg border px-3 py-2 text-sm"
          />
          <button
            type="button"
            disabled={loading}
            onClick={() => void checkOrConsume(false)}
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {loading ? 'Checking...' : 'Continue with Gmail'}
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-gray-50 px-3 py-2 text-xs">
          <span>Signed in: <strong>{signedInEmail}</strong></span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => void checkOrConsume(true)}
              className="rounded bg-black px-3 py-1.5 text-white disabled:opacity-50"
            >
              {loading ? 'Running...' : 'Use 1 Trial / Run Tool'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSignedInEmail(null);
                setSnapshot(null);
                setUnlockedForRun(false);
              }}
              className="rounded border px-2.5 py-1.5"
            >
              Switch Gmail
            </button>
          </div>
        </div>
      )}

      {error && <p className="text-sm font-medium text-red-600">{error}</p>}

      {snapshot?.access === 'upgrade_required' && (
        <div className="rounded-lg border border-amber-400 bg-amber-50 p-4 text-sm">
          <p className="font-semibold">3 Free Trials Complete</p>
          <p className="mt-1 text-gray-700">
            Unlimited access ke liye Student Pro ($2.99/mo) ya Teacher Pro ($7.99/mo) activate karein.
          </p>
          <Link
            href="/checkout/pk"
            className="mt-3 inline-block rounded-lg bg-black px-4 py-2 text-xs font-medium text-white"
          >
            Upgrade via JazzCash / Easypaisa / Meezan
          </Link>
        </div>
      )}

      {unlockedForRun && <div className="pt-2">{children}</div>}
    </div>
  );
}
