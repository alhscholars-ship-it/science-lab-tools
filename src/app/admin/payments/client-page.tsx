'use client';

import { useCallback, useEffect, useState } from 'react';
import type { AuditLogEntry, StoredPayment, StoredUser } from '@/lib/entitlements/store';

interface AdminOverviewResponse {
  adminEmail: string;
  counts: {
    users: number;
    pendingPayments: number;
    verifiedPayments: number;
    trialRecords: number;
    auditLogs: number;
  };
  users: StoredUser[];
  payments: StoredPayment[];
  auditLogs: AuditLogEntry[];
}

export default function AdminPaymentsPage() {
  const [data, setData] = useState<AdminOverviewResponse | null>(null);
  const [adminEmail, setAdminEmail] = useState('admin@sciencecalchub.com');
  const [adminSecret, setAdminSecret] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const fetchOverview = useCallback(
    async (email: string, secret: string) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/admin/overview', {
          headers: {
            'x-admin-email': email,
            ...(secret ? { 'x-admin-secret': secret } : {}),
          },
        });
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || 'Failed to load admin overview');
        }
        setData(json as AdminOverviewResponse);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading overview');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    let active = true;
    const headers: Record<string, string> = { 'x-admin-email': adminEmail };
    if (adminSecret) headers['x-admin-secret'] = adminSecret;

    fetch('/api/admin/overview', { headers })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Failed to load admin overview');
        return json as AdminOverviewResponse;
      })
      .then((json) => {
        if (active) {
          setData(json);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Error loading overview');
      });

    return () => {
      active = false;
    };
  }, [adminEmail, adminSecret]);

  async function handleReview(paymentId: string, decision: 'verified' | 'rejected') {
    setActionMsg(null);
    setError(null);
    try {
      const res = await fetch('/api/admin/payments/review', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-email': adminEmail,
          ...(adminSecret ? { 'x-admin-secret': adminSecret } : {}),
        },
        body: JSON.stringify({ paymentId, decision }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Review failed');
      }
      setActionMsg(`Payment ${paymentId.slice(0, 8)} marked as ${decision}.`);
      await fetchOverview(adminEmail, adminSecret);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Review error');
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Admin Panel — Payments &amp; Users</h1>
          <p className="text-sm text-gray-600">
            JazzCash / Easypaisa / Meezan Bank receipts verify karein aur subscriptions activate karein.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void fetchOverview(adminEmail, adminSecret)}
          className="rounded-lg border px-4 py-2 text-sm font-medium"
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 rounded-xl border p-4">
        <div>
          <label className="block text-xs font-medium text-gray-600">Admin Email Header</label>
          <input
            type="email"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border px-3 py-1.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600">Admin Secret (Optional in Local Dev)</label>
          <input
            type="password"
            value={adminSecret}
            onChange={(e) => setAdminSecret(e.target.value)}
            className="mt-1 w-full rounded-lg border px-3 py-1.5 text-sm"
          />
        </div>
      </div>

      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
      {actionMsg && <p className="text-sm font-medium text-green-700">{actionMsg}</p>}

      {data && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-xl border p-3">
              <div className="text-xs text-gray-500">Users</div>
              <div className="text-xl font-bold">{data.counts.users}</div>
            </div>
            <div className="rounded-xl border p-3">
              <div className="text-xs text-gray-500">Pending</div>
              <div className="text-xl font-bold">{data.counts.pendingPayments}</div>
            </div>
            <div className="rounded-xl border p-3">
              <div className="text-xs text-gray-500">Verified</div>
              <div className="text-xl font-bold">{data.counts.verifiedPayments}</div>
            </div>
            <div className="rounded-xl border p-3">
              <div className="text-xs text-gray-500">Trial Rows</div>
              <div className="text-xl font-bold">{data.counts.trialRecords}</div>
            </div>
            <div className="rounded-xl border p-3">
              <div className="text-xs text-gray-500">Audit Logs</div>
              <div className="text-xl font-bold">{data.counts.auditLogs}</div>
            </div>
          </div>

          <section className="rounded-xl border p-4 space-y-3">
            <h2 className="text-lg font-semibold">Payments Queue</h2>
            {data.payments.length === 0 ? (
              <p className="text-sm text-gray-500">Abhi koi payment request nahi hai.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="py-2 pr-3">User</th>
                      <th className="py-2 pr-3">Provider</th>
                      <th className="py-2 pr-3">Plan</th>
                      <th className="py-2 pr-3">TID</th>
                      <th className="py-2 pr-3">PKR</th>
                      <th className="py-2 pr-3">Status</th>
                      <th className="py-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.payments.map((p) => (
                      <tr key={p.id} className="border-b">
                        <td className="py-2 pr-3">{p.userEmail}</td>
                        <td className="py-2 pr-3">{p.provider}</td>
                        <td className="py-2 pr-3">
                          {p.planRequested} ({p.billingCycle})
                        </td>
                        <td className="py-2 pr-3 font-mono text-xs">{p.referenceId}</td>
                        <td className="py-2 pr-3">{p.amountPkr ?? '-'}</td>
                        <td className="py-2 pr-3">{p.status}</td>
                        <td className="py-2 space-x-2">
                          {p.status === 'pending' ? (
                            <>
                              <button
                                type="button"
                                onClick={() => void handleReview(p.id, 'verified')}
                                className="rounded bg-green-700 px-2.5 py-1 text-xs text-white"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleReview(p.id, 'rejected')}
                                className="rounded bg-red-700 px-2.5 py-1 text-xs text-white"
                              >
                                Reject
                              </button>
                            </>
                          ) : (
                            <span className="text-xs text-gray-500">Reviewed</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="rounded-xl border p-4 space-y-2">
            <h2 className="text-lg font-semibold">Recent Audit Logs</h2>
            {data.auditLogs.length === 0 ? (
              <p className="text-sm text-gray-500">Koi audit log nahi hai.</p>
            ) : (
              <ul className="space-y-1 text-xs font-mono">
                {data.auditLogs.slice(0, 15).map((log) => (
                  <li key={log.id}>
                    [{log.createdAt}] {log.adminEmail} → {log.action} ({log.targetId.slice(0, 8)})
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </main>
  );
}
