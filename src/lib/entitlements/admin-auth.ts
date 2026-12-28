import { NextRequest } from 'next/server';

export function isAuthorizedAdmin(req: NextRequest): { ok: boolean; adminEmail: string } {
  const configuredAdmins = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  const headerEmail = (req.headers.get('x-admin-email') ?? '').trim().toLowerCase();
  const adminSecret = process.env.ADMIN_API_SECRET ?? '';
  const headerSecret = req.headers.get('x-admin-secret') ?? '';

  if (adminSecret && headerSecret === adminSecret) {
    return {
      ok: true,
      adminEmail: headerEmail || configuredAdmins[0] || 'admin@sciencecalchub.com',
    };
  }

  if (configuredAdmins.length > 0 && headerEmail && configuredAdmins.includes(headerEmail)) {
    return { ok: true, adminEmail: headerEmail };
  }

  // Local dev fallback only when no ADMIN_API_SECRET or ADMIN_EMAILS are configured
  if (process.env.NODE_ENV !== 'production' && !adminSecret && configuredAdmins.length === 0) {
    return { ok: true, adminEmail: headerEmail || 'local-admin@sciencecalchub.com' };
  }

  return { ok: false, adminEmail: headerEmail };
}
