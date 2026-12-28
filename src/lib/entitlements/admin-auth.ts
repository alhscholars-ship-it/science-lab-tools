import crypto from 'crypto';
import { NextRequest } from 'next/server';

export const ADMIN_COOKIE_NAME = 'alh_admin_session';

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length || bufA.length === 0) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function createAdminSessionToken(username: string, secret: string): string {
  const payload = Buffer.from(JSON.stringify({ u: username, exp: Date.now() + 86400_000 * 7 })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string, secret: string): { valid: boolean; username: string } {
  const parts = token.split('.');
  if (parts.length !== 2 || !secret) return { valid: false, username: '' };
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (!safeEqual(sig, expected)) return { valid: false, username: '' };
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { u?: string; exp?: number };
    if (!data.u || !data.exp || Date.now() > data.exp) return { valid: false, username: '' };
    return { valid: true, username: data.u };
  } catch {
    return { valid: false, username: '' };
  }
}

export function isOwnerEmail(email?: string | null): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  const owners = (process.env.OWNER_EMAILS ?? process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return owners.includes(normalized);
}

export function isAuthorizedAdmin(req: NextRequest): { ok: boolean; adminEmail: string } {
  const configuredAdmins = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  const headerEmail = (req.headers.get('x-admin-email') ?? '').trim().toLowerCase();
  const adminSecret = process.env.ADMIN_API_SECRET ?? process.env.ADMIN_SESSION_SECRET ?? '';
  const headerSecret = req.headers.get('x-admin-secret') ?? '';

  const cookieToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value ?? '';
  if (cookieToken && adminSecret) {
    const session = verifyAdminSessionToken(cookieToken, adminSecret);
    if (session.valid) {
      return { ok: true, adminEmail: headerEmail || session.username };
    }
  }

  if (adminSecret && headerSecret && safeEqual(headerSecret, adminSecret)) {
    return {
      ok: true,
      adminEmail: headerEmail || configuredAdmins[0] || 'owner@sciencecalchub.com',
    };
  }

  if (configuredAdmins.length > 0 && headerEmail && configuredAdmins.includes(headerEmail)) {
    return { ok: true, adminEmail: headerEmail };
  }

  if (process.env.NODE_ENV !== 'production' && !adminSecret && configuredAdmins.length === 0) {
    return { ok: true, adminEmail: headerEmail || 'local-admin@sciencecalchub.com' };
  }

  return { ok: false, adminEmail: headerEmail };
}
