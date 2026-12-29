'use client';

import { useCallback, useEffect, useState } from 'react';

interface PaymentItem {
  id: string;
  email: string;
  plan: string;
  billingCycle: string;
  provider: string;
  amountPkr: number;
  transactionId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export default function AdminClientPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setChecking(true);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/overview', { cache: 'no-store' });
      if (!res.ok) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as { payments?: PaymentItem[] };
      setAuthenticated(true);
      setPayments(Array.isArray(data.payments) ? data.payments : []);
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/overview", { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          setAuthenticated(false);
          setChecking(false);
          return;
        }
        const data = (await res.json()) as { payments?: PaymentItem[] };
        setAuthenticated(true);
        setPayments(Array.isArray(data.payments) ? data.payments : []);
        setChecking(false);
      })
      .catch(() => {
        if (!active) return;
        setAuthenticated(false);
        setChecking(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setMessage(data.error || 'Login failed');
      return;
    }
    setPassword('');
    await loadData();
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthenticated(false);
    setPayments([]);
  }

  async function reviewPayment(paymentId: string, decision: 'approved' | 'rejected') {
    const res = await fetch('/api/admin/payments/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paymentId, decision }),
    });
    if (res.ok) {
      setMessage(`Payment ${decision}.`);
      await loadData();
    }
  }

  if (checking) {
    return <div className="mx-auto max-w-md px-4 py-20 text-center text-sm text-slate-300">Checking session...</div>;
  }

  if (!authenticated) {
    return (
      <form
        onSubmit={(e) => void handleLogin(e)}
        className="mx-auto my-16 max-w-md space-y-4 rounded-2xl border border-slate-800 bg-slate-900/90 p-6 text-slate-100"
      >
        <h1 className="text-xl font-bold text-white">Private Admin Login</h1>
        <p className="text-xs text-slate-400">Sirf authorized username aur password se open hoga.</p>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Admin Username"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin Password / Code"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
        />
        {message && <div className="text-xs text-rose-300">{message}</div>}
        <button
          type="submit"
          className="w-full rounded-lg bg-cyan-600 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
        >
          Unlock Admin Panel
        </button>
      </form>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Command Center</h1>
          <p className="text-xs text-slate-400">
            JazzCash: <strong className="text-cyan-300">03018017905</strong> · Easypaisa:{' '}
            <strong className="text-emerald-300">03151666112</strong>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void loadData()}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white"
          >
            Logout
          </button>
        </div>
      </div>

      {message && (
        <div className="rounded-lg border border-cyan-500/40 bg-cyan-950/40 px-4 py-2.5 text-xs text-cyan-200">
          {message}
        </div>
      )}

      <div className="space-y-3">
        {payments.map((p) => (
          <div
            key={p.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-sm"
          >
            <div>
              <div className="font-semibold text-white">{p.email}</div>
              <div className="text-xs text-slate-400">
                {p.plan} · {p.provider} · PKR {p.amountPkr} · TID: {p.transactionId} ·{' '}
                <span className="uppercase">{p.status}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void reviewPayment(p.id, 'approved')}
                className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => void reviewPayment(p.id, 'rejected')}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
