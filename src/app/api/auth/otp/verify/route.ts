import { NextRequest, NextResponse } from 'next/server';
import { isValidGmail, verifyOtp } from '@/lib/auth/otp-store';

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { email?: string; code?: string };
  const email = (body.email || '').trim().toLowerCase();
  const code = (body.code || '').trim();

  if (!isValidGmail(email) || !/^\d{6}$/.test(code)) {
    return NextResponse.json({ error: 'Valid @gmail.com aur 6-digit code zaroori hai' }, { status: 400 });
  }

  const check = verifyOtp(email, code);
  if (!check.ok) {
    return NextResponse.json({ error: check.reason || 'Verification failed' }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true, email, verified: true });
  res.cookies.set('alh_user_email', email, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
