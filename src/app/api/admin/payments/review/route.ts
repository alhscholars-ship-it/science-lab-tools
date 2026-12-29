import { NextRequest, NextResponse } from 'next/server';
import { reviewPaymentRequest } from '@/lib/entitlements/store';
import { isAuthorizedAdmin } from '@/lib/entitlements/admin-auth';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export async function POST(req: NextRequest) {
  const auth = isAuthorizedAdmin(req);
  const cookieAuthed = await isAdminAuthenticated();
  if (!auth.ok && !cookieAuthed) {
    return NextResponse.json({ error: 'Unauthorized admin access' }, { status: 403 });
  }

  try {
    const body = (await req.json()) as {
      paymentId?: string;
      decision?: 'verified' | 'rejected';
      adminNote?: string;
    };

    if (!body.paymentId || !body.decision || !['verified', 'rejected'].includes(body.decision)) {
      return NextResponse.json(
        { error: 'paymentId and valid decision (verified | rejected) are required' },
        { status: 400 }
      );
    }

    const payment = await reviewPaymentRequest({
      paymentId: body.paymentId.trim(),
      decision: body.decision,
      adminId: 'admin',
      adminEmail: auth.adminEmail,
      adminNote: body.adminNote,
    });

    return NextResponse.json({ success: true, payment });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
