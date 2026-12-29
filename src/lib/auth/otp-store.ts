import crypto from 'crypto';

interface OtpEntry {
  email: string;
  codeHash: string;
  expiresAt: number;
  attempts: number;
}

const globalForOtp = globalThis as unknown as { __alhOtpStore?: Map<string, OtpEntry> };
const store = globalForOtp.__alhOtpStore ?? new Map<string, OtpEntry>();
globalForOtp.__alhOtpStore = store;

function getSecret(): string {
  return process.env.OTP_SECRET || process.env.ADMIN_SESSION_SECRET || 'alh-otp-dev-secret';
}

export function isValidGmail(email: string): boolean {
  return /^[a-z0-9._%+-]+@gmail\.com$/i.test(email.trim());
}

export async function issueOtp(email: string): Promise<{ expiresInSec: number; devCode?: string }> {
  const normalized = email.trim().toLowerCase();
  const code = String(crypto.randomInt(100000, 999999));
  const codeHash = crypto.createHmac('sha256', getSecret()).update(`${normalized}:${code}`).digest('hex');
  const ttlMs = 10 * 60 * 1000;
  store.set(normalized, { email: normalized, codeHash, expiresAt: Date.now() + ttlMs, attempts: 0 });

  const apiKey = process.env.RESEND_API_KEY?.replace(/\s+/g, '') || '';
  const fromEmail = (process.env.OTP_FROM_EMAIL || 'onboarding@resend.dev').trim();

  if (apiKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: fromEmail,
        to: [normalized],
        subject: 'ALH Science Hub — Your 6-Digit Login Code',
        html: `<p>Your login verification code is <strong>${code}</strong>. It expires in 10 minutes.</p>`,
      }),
    });
    if (!res.ok) {
      const details = await res.text().catch(() => '');
      throw new Error(`Resend ${res.status}: ${details.slice(0, 180) || 'send failed'}`);
    }
    return { expiresInSec: 600 };
  }

  if (process.env.OTP_DEV_DEBUG === 'true') {
    return { expiresInSec: 600, devCode: code };
  }

  throw new Error('Email OTP provider not configured (set RESEND_API_KEY in Vercel)');
}

export function verifyOtp(email: string, code: string): { ok: boolean; reason?: string } {
  const normalized = email.trim().toLowerCase();
  const entry = store.get(normalized);
  if (!entry) return { ok: false, reason: 'Code expired ya bheja nahi gaya' };
  if (Date.now() > entry.expiresAt) {
    store.delete(normalized);
    return { ok: false, reason: 'Code expire ho gaya, dobara send karein' };
  }
  if (entry.attempts >= 5) {
    store.delete(normalized);
    return { ok: false, reason: 'Too many attempts, naya code mangwayein' };
  }
  const expected = crypto.createHmac('sha256', getSecret()).update(`${normalized}:${code.trim()}`).digest('hex');
  const a = Buffer.from(entry.codeHash);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    entry.attempts += 1;
    return { ok: false, reason: 'Galat 6-digit code' };
  }
  store.delete(normalized);
  return { ok: true };
}
