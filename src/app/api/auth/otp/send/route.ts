import { NextRequest, NextResponse } from 'next/server';
import { isValidGmail, issueOtp } from '@/lib/auth/otp-store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as { email?: string };
    const email = (body.email || '').trim().toLowerCase();
    if (!isValidGmail(email)) {
      return NextResponse.json({ error: 'Sirf valid @gmail.com address allowed hai' }, { status: 400 });
    }
    const result = await issueOtp(email);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'OTP send failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
