'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

interface PaymentItem {
  id: string;
  email: string;
  plan: string;
  billingCycle: string;
  provider: string;
  amountPkr: number;
  transactionId: string;
  status: 'pending' | 'approved' | 'verified' | 'rejected';
  createdAt: string;
}

interface UserItem {
  id: string;
  email: string;
  plan: string;
  billingCycle: string;
  isPro: boolean;
  createdAt: string;
}

interface TrialItem {
  userId: string;
  email?: string;
  toolSlug: string;
  usedCount: number;
  updatedAt: string;
}

interface AuditLogItem {
  id: string;
  actorEmail?: string;
  action: string;
  targetType?: string;
  targetId?: string;
  details?: Record<string, unknown>;
  createdAt: string;
}

interface OverviewPayload {
  counts?: {
    users: number;
    pendingPayments: number;
    verifiedPayments: number;
    trialRecords: number;
    auditLogs: number;
  };
  payments?: PaymentItem[];
  users?: UserItem[];
  trialUsages?: TrialItem[];
  auditLogs?: AuditLogItem[];
}

export default function AdminClientPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'payments' | 'users' | 'logs' | 'controls'>('payments');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'verified' | 'rejected'>('all');
  const [overview, setOverview] = useState<OverviewPayload>({});
  const [message, setMessage] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Live control states (editable in panel)
  const [jazzCashNo, setJazzCashNo] = useState('03018017905');
  const [easypaisaNo, setEasypaisaNo] = useState('03151666112');
  const [trialLimit, setTrialLimit] = useState('1');
  const [instantUnlockNote, setInstantUnlockNote] = useState('Auto-unlock enabled after TID submit; revoke anytime.');

  const loadData = useCallback(async () => {
    setChecking(true);
    try {
      const res = await fetch('/api/admin/overview', { cache: 'no-store' });
      if (!res.ok) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as OverviewPayload;
      setAuthenticated(true);
      setOverview(data);
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/overview', { cache: 'no-store' })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          setAuthenticated(false);
          setChecking(false);
          return;
        }
        const data = (await res.json()) as OverviewPayload;
        setAuthenticated(true);
        setOverview(data);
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
    setOverview({});
  }

  async function reviewPayment(paymentId: string, decision: 'approved' | 'rejected') {
    setBusyId(paymentId);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/payments/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId, decision }),
      });
      if (res.ok) {
        setMessage(`Payment ${paymentId} marked as ${decision}.`);
        await loadData();
      } else {
        setMessage('Review failed — check server logs.');
      }
    } finally {
      setBusyId(null);
    }
  }

  const payments = useMemo(() => overview.payments ?? [], [overview.payments]);
  const users = useMemo(() => overview.users ?? [], [overview.users]);
  const trialUsages = useMemo(() => overview.trialUsages ?? [], [overview.trialUsages]);
  const auditLogs = useMemo(() => overview.auditLogs ?? [], [overview.auditLogs]);

  const filteredPayments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return payments.filter((p) => {
      const statusOk = statusFilter === 'all' || p.status === statusFilter;
      const qOk =
        !q ||
        p.email.toLowerCase().includes(q) ||
        p.transactionId.toLowerCase().includes(q) ||
        p.provider.toLowerCase().includes(q);
      return statusOk && qOk;
    });
  }, [payments, search, statusFilter]);

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return auditLogs;
    return auditLogs.filter((l) =>
      JSON.stringify(l).toLowerCase().includes(q)
    );
  }, [auditLogs, search]);

  function exportPaymentsCsv() {
    const headers = ['id', 'email', 'plan', 'billingCycle', 'provider', 'amountPkr', 'transactionId', 'status', 'createdAt'];
    const rows = filteredPayments.map((p) =>
      headers.map((h) => JSON.stringify(String((p as unknown as Record<string, unknown>)[h] ?? ''))).join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'alh-payments-export.csv';
    a.click();
    URL.revokeObjectURL(url);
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

  const counts = overview.counts ?? {
    users: users.length,
    pendingPayments: payments.filter((p) => p.status === 'pending').length,
    verifiedPayments: payments.filter((p) => p.status === 'verified' || p.status === 'approved').length,
    trialRecords: trialUsages.length,
    auditLogs: auditLogs.length,
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 text-slate-100">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-cyan-300">ALH Science Hub · Private Control</p>
          <h1 className="mt-1 text-2xl font-bold text-white">Admin Command Center</h1>
          <p className="mt-1 text-xs text-slate-400">
            JazzCash: <strong className="text-cyan-300">{jazzCashNo}</strong> · Easypaisa:{' '}
            <strong className="text-emerald-300">{easypaisaNo}</strong> · Trial Limit:{' '}
            <strong className="text-amber-300">{trialLimit}</strong>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportPaymentsCsv}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => void loadData()}
            className="rounded-lg border border-cyan-500/40 bg-cyan-950/40 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-900/50"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-500"
          >
            Logout
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: 'Gmail Users', value: counts.users, tone: 'text-white' },
          { label: 'Pending Payments', value: counts.pendingPayments, tone: 'text-amber-300' },
          { label: 'Verified / Active', value: counts.verifiedPayments, tone: 'text-emerald-300' },
          { label: '1-Trial Records', value: counts.trialRecords, tone: 'text-cyan-300' },
          { label: 'Audit Logs', value: counts.auditLogs, tone: 'text-indigo-300' },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="text-xs text-slate-400">{kpi.label}</div>
            <div className={`mt-1 text-2xl font-bold ${kpi.tone}`}>{kpi.value}</div>
          </div>
        ))}
      </div>

      {message && (
        <div className="rounded-xl border border-cyan-500/40 bg-cyan-950/40 px-4 py-2.5 text-xs text-cyan-200">
          {message}
        </div>
      )}

      {/* Navigation Tabs + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['payments', `Payments (${payments.length})`],
              ['users', `Users & Trials (${users.length})`],
              ['logs', `Audit Logs (${auditLogs.length})`],
              ['controls', 'Live Controls'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === id
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Gmail, TID, action..."
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs text-white sm:w-64"
        />
      </div>

      {/* Tab 1: Payments */}
      {activeTab === 'payments' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {(['all', 'pending', 'approved', 'verified', 'rejected'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-lg px-3 py-1 text-xs capitalize ${
                  statusFilter === st
                    ? 'bg-slate-700 text-white'
                    : 'border border-slate-800 bg-slate-950 text-slate-400'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {filteredPayments.length === 0 ? (
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-center text-xs text-slate-400">
              Koi payment record match nahi hua.
            </div>
          ) : (
            filteredPayments.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-sm"
              >
                <div>
                  <div className="font-semibold text-white">{p.email}</div>
                  <div className="text-xs text-slate-400">
                    {p.plan} ({p.billingCycle}) · {p.provider} · PKR {p.amountPkr} · TID: <strong className="text-slate-200">{p.transactionId}</strong> ·{' '}
                    <span className="uppercase text-cyan-300">{p.status}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={busyId === p.id}
                    onClick={() => void reviewPayment(p.id, 'approved')}
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                  >
                    Approve / Unlock
                  </button>
                  <button
                    type="button"
                    disabled={busyId === p.id}
                    onClick={() => void reviewPayment(p.id, 'rejected')}
                    className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-50"
                  >
                    Reject / Revoke
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Users & Trials */}
      {activeTab === 'users' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="text-sm font-bold text-white">Registered Gmail Accounts</h2>
            {users.length === 0 ? (
              <div className="text-xs text-slate-400">No users yet.</div>
            ) : (
              users.map((u) => (
                <div key={u.id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs">
                  <div>
                    <div className="font-semibold text-white">{u.email}</div>
                    <div className="text-slate-400">{u.plan} · {u.billingCycle}</div>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 font-semibold ${u.isPro ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-300'}`}>
                    {u.isPro ? 'PRO' : 'TRIAL'}
                  </span>
                </div>
              ))
            )}
          </div>
          <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="text-sm font-bold text-white">1-Free-Trial Usage</h2>
            {trialUsages.length === 0 ? (
              <div className="text-xs text-slate-400">No trial records yet.</div>
            ) : (
              trialUsages.map((t, idx) => (
                <div key={`${t.userId}-${t.toolSlug}-${idx}`} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs">
                  <div>
                    <div className="font-semibold text-white">{t.email || t.userId}</div>
                    <div className="text-slate-400">{t.toolSlug}</div>
                  </div>
                  <span className="font-mono text-cyan-300">Used: {t.usedCount}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Audit Logs */}
      {activeTab === 'logs' && (
        <div className="space-y-2">
          {filteredLogs.length === 0 ? (
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-center text-xs text-slate-400">
              Koi audit/feedback/auth/report log nahi mila.
            </div>
          ) : (
            filteredLogs.map((log) => (
              <div key={log.id} className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-cyan-300">{log.action}</span>
                  <span className="text-slate-400">{log.actorEmail || 'system'} · {log.createdAt}</span>
                </div>
                {log.details && (
                  <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-950 p-2 text-[11px] text-slate-300">
                    {JSON.stringify(log.details, null, 2)}
                  </pre>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 4: Live Controls */}
      {activeTab === 'controls' && (
        <div className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">JazzCash Account</label>
            <input
              value={jazzCashNo}
              onChange={(e) => setJazzCashNo(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Easypaisa Account</label>
            <input
              value={easypaisaNo}
              onChange={(e) => setEasypaisaNo(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Free Trial Limit (Display/Policy)</label>
            <input
              value={trialLimit}
              onChange={(e) => setTrialLimit(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Unlock &amp; Revoke Policy Note</label>
            <input
              value={instantUnlockNote}
              onChange={(e) => setInstantUnlockNote(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="button"
              onClick={() => setMessage('Local command-center overrides updated for this session.')}
              className="rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
            >
              Apply Session Overrides
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
