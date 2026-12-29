import { NextRequest, NextResponse } from 'next/server';
import { listAdminOverview } from '@/lib/entitlements/store';
import { isAuthorizedAdmin } from '@/lib/entitlements/admin-auth';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export async function GET(req: NextRequest) {
  const auth = isAuthorizedAdmin(req);
  const cookieAuthed = await isAdminAuthenticated();
  if (!auth.ok && !cookieAuthed) {
    return NextResponse.json({ error: 'Unauthorized admin access' }, { status: 403 });
  }

  const overview = await listAdminOverview();
  return NextResponse.json({
    adminEmail: auth.adminEmail,
    counts: {
      users: overview.users.length,
      pendingPayments: overview.payments.filter((p) => p.status === 'pending').length,
      verifiedPayments: overview.payments.filter((p) => p.status === 'verified').length,
      trialRecords: overview.trialUsages.length,
      auditLogs: overview.auditLogs.length,
    },
    ...overview,
  });
}
