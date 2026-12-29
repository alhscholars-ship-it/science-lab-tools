import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, signAdminSession, verifyAdminCredentials } from '@/lib/admin-auth';

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { username?: string; password?: string };
  const username = (body.username || '').trim();
  const password = (body.password || '').trim();

  if (!verifyAdminCredentials(username, password)) {
    return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
  }

  const token = signAdminSession(username);
  const res = NextResponse.json({ ok: true, username });
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
