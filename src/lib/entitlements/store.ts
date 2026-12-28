// EROFS_SAFE_STORE
import { Pool } from 'pg';

import os from 'node:os';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { db } from '@/prisma/db';
import {
ADVANCE_TOOL_TRIAL_LIMIT,
type BillingCycle,
type EntitlementSnapshot,
type PaymentProvider,
type PaymentStatus,
type PlanTier,
type UserRole,
} from './types';

function resolveEntitlementsFile(): string {
if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
return path.join(os.tmpdir(), 'science-lab-tools', 'entitlements.json');
}
return path.join(process.cwd(), '.local-data', 'entitlements.json');
}

export interface StoredUser {
id: string;
email: string;
name: string;
role: UserRole;
plan: PlanTier;
billingCycle: BillingCycle;
isActiveSubscription: boolean;
periodStart: string | null;
periodEnd: string | null;
createdAt: string;
}

export interface StoredTrialUsage {
userId: string;
toolSlug: string;
usedCount: number;
maxAllowed: number;
updatedAt: string;
}

export interface StoredPayment {
id: string;
userId: string;
userEmail: string;
provider: PaymentProvider;
planRequested: Exclude<PlanTier, 'free'>;
billingCycle: BillingCycle;
amountPkr: number | null;
amountUsdCents: number | null;
referenceId: string;
proofUrl: string | null;
status: PaymentStatus;
adminNote: string | null;
reviewedBy: string | null;
reviewedAt: string | null;
createdAt: string;
}

export interface AuditLogEntry {
id: string;
adminId: string;
adminEmail: string;
action: 'PAYMENT_APPROVED' | 'PAYMENT_REJECTED' | 'TRIAL_RESET' | 'PLAN_OVERRIDE';
targetId: string;
details: Record<string, string | number | null>;
createdAt: string;
}

export interface EntitlementsDatabase {
users: StoredUser[];
trialUsages: StoredTrialUsage[];
payments: StoredPayment[];
auditLogs: AuditLogEntry[];
}

const DATA_FILE = resolveEntitlementsFile();

const DEFAULT_DB: EntitlementsDatabase = {
users: [],
trialUsages: [],
payments: [],
auditLogs: [],
};

function hasDatabaseUrl(): boolean {
return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

async function readDb(): Promise<EntitlementsDatabase> {
try {
const raw = await readFile(DATA_FILE, 'utf8');
return JSON.parse(raw) as EntitlementsDatabase;
} catch {
return structuredClone(DEFAULT_DB);
}
}

async function writeDb(state: EntitlementsDatabase): Promise<void> {
await mkdir(path.dirname(DATA_FILE), { recursive: true });
await writeFile(DATA_FILE, JSON.stringify(state, null, 2), 'utf8');
}

function isSubscriptionActive(user: StoredUser): boolean {
if (!user.isActiveSubscription || user.plan === 'free' || !user.periodEnd) {
return false;
}
return new Date(user.periodEnd).getTime() > Date.now();
}

let _pgPool: Pool | undefined;

function getPgPool(): Pool {
  if (_pgPool) return _pgPool;
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    throw new Error('DATABASE_URL is not configured');
  }
  _pgPool = new Pool({
    connectionString: url,
    ssl: url.includes('localhost') ? undefined : { rejectUnauthorized: false },
    max: 3,
  });
  return _pgPool;
}

async function queryPg(sql: string, params: unknown[] = []): Promise<Record<string, unknown>[]> {
  const pool = getPgPool();
  const res = await pool.query<Record<string, unknown>>(sql, params);
  return res.rows ?? [];
}

function mapUserRow(row: Record<string, unknown>): StoredUser {
return {
id: String(row.id),
email: String(row.email),
name: String(row.name),
role: (row.role as UserRole) ?? 'user',
plan: (row.plan as PlanTier) ?? 'free',
billingCycle: (row.billingCycle as BillingCycle) ?? 'monthly',
isActiveSubscription: Boolean(row.isActiveSubscription),
periodStart: row.periodStart ? new Date(String(row.periodStart)).toISOString() : null,
periodEnd: row.periodEnd ? new Date(String(row.periodEnd)).toISOString() : null,
createdAt: row.createdAt ? new Date(String(row.createdAt)).toISOString() : new Date().toISOString(),
};
}

function mapPaymentRow(row: Record<string, unknown>): StoredPayment {
return {
id: String(row.id),
userId: String(row.userId ?? ''),
userEmail: String(row.userEmail),
provider: row.provider as PaymentProvider,
planRequested: row.planRequested as Exclude<PlanTier, 'free'>,
billingCycle: (row.billingCycle as BillingCycle) ?? 'monthly',
amountPkr: row.amountPkr === null || row.amountPkr === undefined ? null : Number(row.amountPkr),
amountUsdCents:
  row.amountUsdCents === null || row.amountUsdCents === undefined ? null : Number(row.amountUsdCents),
referenceId: String(row.referenceId),
proofUrl: row.proofUrl ? String(row.proofUrl) : null,
status: (row.status as PaymentStatus) ?? 'pending',
adminNote: row.adminNote ? String(row.adminNote) : null,
reviewedBy: row.reviewedBy ? String(row.reviewedBy) : null,
reviewedAt: row.reviewedAt ? new Date(String(row.reviewedAt)).toISOString() : null,
createdAt: row.createdAt ? new Date(String(row.createdAt)).toISOString() : new Date().toISOString(),
};
}

export async function upsertGoogleUser(input: {
email: string;
name?: string;
role?: UserRole;
}): Promise<StoredUser> {
const normalizedEmail = input.email.trim().toLowerCase();
const resolvedName = input.name?.trim() || normalizedEmail.split('@')[0];
const resolvedRole: UserRole = input.role ?? 'user';

if (hasDatabaseUrl()) {
const existingRows = await queryPg('SELECT * FROM "User" WHERE email = $1 LIMIT 1', [normalizedEmail]);
if (existingRows.length > 0) {
  const existing = mapUserRow(existingRows[0]);
  if (input.name && existing.name !== input.name.trim()) {
    const updated = await queryPg(
      'UPDATE "User" SET name = $1 WHERE id = $2 RETURNING *',
      [input.name.trim(), existing.id]
    );
    return updated.length > 0 ? mapUserRow(updated[0]) : existing;
  }
  return existing;
}

const id = crypto.randomUUID();
const nowIso = new Date().toISOString();
const inserted = await queryPg(
  `INSERT INTO "User" (id, email, name, role, plan, "billingCycle", "isActiveSubscription", "createdAt")
   VALUES ($1, $2, $3, $4, 'free', 'monthly', false, $5)
   RETURNING *`,
  [id, normalizedEmail, resolvedName, resolvedRole, nowIso]
);
return inserted.length > 0
  ? mapUserRow(inserted[0])
  : {
      id,
      email: normalizedEmail,
      name: resolvedName,
      role: resolvedRole,
      plan: 'free',
      billingCycle: 'monthly',
      isActiveSubscription: false,
      periodStart: null,
      periodEnd: null,
      createdAt: nowIso,
    };
}

const state = await readDb();
const existing = state.users.find((u) => u.email === normalizedEmail);
if (existing) {
if (input.name && existing.name !== input.name) {
  existing.name = input.name;
  await writeDb(state);
}
return existing;
}

const newUser: StoredUser = {
id: crypto.randomUUID(),
email: normalizedEmail,
name: resolvedName,
role: resolvedRole,
plan: 'free',
billingCycle: 'monthly',
isActiveSubscription: false,
periodStart: null,
periodEnd: null,
createdAt: new Date().toISOString(),
};

state.users.push(newUser);
await writeDb(state);
return newUser;
}

export async function getEntitlementSnapshot(input: {
userEmail: string | null;
toolSlug: string;
isAdvanceTool: boolean;
}): Promise<EntitlementSnapshot> {
if (!input.isAdvanceTool) {
return {
  userId: null,
  email: input.userEmail,
  role: 'user',
  plan: 'free',
  isActiveSubscription: false,
  periodEnd: null,
  toolSlug: input.toolSlug,
  usedTrials: 0,
  remainingTrials: ADVANCE_TOOL_TRIAL_LIMIT,
  requiresLogin: false,
  access: 'free_core',
};
}

if (!input.userEmail) {
return {
  userId: null,
  email: null,
  role: 'user',
  plan: 'free',
  isActiveSubscription: false,
  periodEnd: null,
  toolSlug: input.toolSlug,
  usedTrials: 0,
  remainingTrials: ADVANCE_TOOL_TRIAL_LIMIT,
  requiresLogin: true,
  access: 'trial_allowed',
};
}

const normalizedEmail = input.userEmail.trim().toLowerCase();

if (hasDatabaseUrl()) {
const userRows = await queryPg('SELECT * FROM "User" WHERE email = $1 LIMIT 1', [normalizedEmail]);
if (userRows.length === 0) {
  return {
    userId: null,
    email: input.userEmail,
    role: 'user',
    plan: 'free',
    isActiveSubscription: false,
    periodEnd: null,
    toolSlug: input.toolSlug,
    usedTrials: 0,
    remainingTrials: ADVANCE_TOOL_TRIAL_LIMIT,
    requiresLogin: true,
    access: 'trial_allowed',
  };
}

const user = mapUserRow(userRows[0]);
if (isSubscriptionActive(user)) {
  return {
    userId: user.id,
    email: user.email,
    role: user.role,
    plan: user.plan,
    isActiveSubscription: true,
    periodEnd: user.periodEnd,
    toolSlug: input.toolSlug,
    usedTrials: 0,
    remainingTrials: Number.POSITIVE_INFINITY,
    requiresLogin: false,
    access: 'subscribed',
  };
}

const usageRows = await queryPg(
  'SELECT * FROM "TrialUsage" WHERE "userId" = $1 AND "toolSlug" = $2 LIMIT 1',
  [user.id, input.toolSlug]
);
const usedTrials = usageRows.length > 0 ? Number(usageRows[0].usedCount ?? 0) : 0;
const maxAllowed = usageRows.length > 0 ? Number(usageRows[0].maxAllowed ?? ADVANCE_TOOL_TRIAL_LIMIT) : ADVANCE_TOOL_TRIAL_LIMIT;
const remainingTrials = Math.max(0, maxAllowed - usedTrials);

return {
  userId: user.id,
  email: user.email,
  role: user.role,
  plan: user.plan,
  isActiveSubscription: false,
  periodEnd: user.periodEnd,
  toolSlug: input.toolSlug,
  usedTrials,
  remainingTrials,
  requiresLogin: false,
  access: remainingTrials > 0 ? 'trial_allowed' : 'upgrade_required',
};
}

const state = await readDb();
const user = state.users.find((u) => u.email === normalizedEmail);
if (!user) {
return {
  userId: null,
  email: input.userEmail,
  role: 'user',
  plan: 'free',
  isActiveSubscription: false,
  periodEnd: null,
  toolSlug: input.toolSlug,
  usedTrials: 0,
  remainingTrials: ADVANCE_TOOL_TRIAL_LIMIT,
  requiresLogin: true,
  access: 'trial_allowed',
};
}

if (isSubscriptionActive(user)) {
return {
  userId: user.id,
  email: user.email,
  role: user.role,
  plan: user.plan,
  isActiveSubscription: true,
  periodEnd: user.periodEnd,
  toolSlug: input.toolSlug,
  usedTrials: 0,
  remainingTrials: Number.POSITIVE_INFINITY,
  requiresLogin: false,
  access: 'subscribed',
};
}

const usage = state.trialUsages.find((t) => t.userId === user.id && t.toolSlug === input.toolSlug);
const usedTrials = usage?.usedCount ?? 0;
const maxAllowed = usage?.maxAllowed ?? ADVANCE_TOOL_TRIAL_LIMIT;
const remainingTrials = Math.max(0, maxAllowed - usedTrials);

return {
userId: user.id,
email: user.email,
role: user.role,
plan: user.plan,
isActiveSubscription: false,
periodEnd: user.periodEnd,
toolSlug: input.toolSlug,
usedTrials,
remainingTrials,
requiresLogin: false,
access: remainingTrials > 0 ? 'trial_allowed' : 'upgrade_required',
};
}

export async function consumeAdvanceToolTrial(input: {
userEmail: string;
toolSlug: string;
}): Promise<EntitlementSnapshot> {
const normalizedEmail = input.userEmail.trim().toLowerCase();

if (hasDatabaseUrl()) {
const userRows = await queryPg('SELECT * FROM "User" WHERE email = $1 LIMIT 1', [normalizedEmail]);
if (userRows.length === 0) {
  throw new Error('Login required before using advance tools');
}
const user = mapUserRow(userRows[0]);
if (isSubscriptionActive(user)) {
  return getEntitlementSnapshot({ userEmail: user.email, toolSlug: input.toolSlug, isAdvanceTool: true });
}

const nowIso = new Date().toISOString();
const usageRows = await queryPg(
  'SELECT * FROM "TrialUsage" WHERE "userId" = $1 AND "toolSlug" = $2 LIMIT 1',
  [user.id, input.toolSlug]
);
let usedCount = usageRows.length > 0 ? Number(usageRows[0].usedCount ?? 0) : 0;
const maxAllowed = usageRows.length > 0 ? Number(usageRows[0].maxAllowed ?? ADVANCE_TOOL_TRIAL_LIMIT) : ADVANCE_TOOL_TRIAL_LIMIT;

if (usedCount < maxAllowed) {
  usedCount += 1;
  if (usageRows.length > 0) {
    await queryPg(
      'UPDATE "TrialUsage" SET "usedCount" = $1, "updatedAt" = $2 WHERE "userId" = $3 AND "toolSlug" = $4',
      [usedCount, nowIso, user.id, input.toolSlug]
    );
  } else {
    await queryPg(
      `INSERT INTO "TrialUsage" (id, "userId", "toolSlug", "usedCount", "maxAllowed", "updatedAt")
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [crypto.randomUUID(), user.id, input.toolSlug, usedCount, maxAllowed, nowIso]
    );
  }
}

const remainingTrials = Math.max(0, maxAllowed - usedCount);
return {
  userId: user.id,
  email: user.email,
  role: user.role,
  plan: user.plan,
  isActiveSubscription: false,
  periodEnd: user.periodEnd,
  toolSlug: input.toolSlug,
  usedTrials: usedCount,
  remainingTrials,
  requiresLogin: false,
  access: remainingTrials > 0 ? 'trial_allowed' : 'upgrade_required',
};
}

const state = await readDb();
const user = state.users.find((u) => u.email === normalizedEmail);
if (!user) {
throw new Error('Login required before using advance tools');
}

if (isSubscriptionActive(user)) {
return getEntitlementSnapshot({ userEmail: user.email, toolSlug: input.toolSlug, isAdvanceTool: true });
}

let usage = state.trialUsages.find((t) => t.userId === user.id && t.toolSlug === input.toolSlug);
if (!usage) {
usage = {
  userId: user.id,
  toolSlug: input.toolSlug,
  usedCount: 0,
  maxAllowed: ADVANCE_TOOL_TRIAL_LIMIT,
  updatedAt: new Date().toISOString(),
};
state.trialUsages.push(usage);
}

if (usage.usedCount < usage.maxAllowed) {
usage.usedCount += 1;
usage.updatedAt = new Date().toISOString();
await writeDb(state);
}

const remainingTrials = Math.max(0, usage.maxAllowed - usage.usedCount);
return {
userId: user.id,
email: user.email,
role: user.role,
plan: user.plan,
isActiveSubscription: false,
periodEnd: user.periodEnd,
toolSlug: input.toolSlug,
usedTrials: usage.usedCount,
remainingTrials,
requiresLogin: false,
access: remainingTrials > 0 ? 'trial_allowed' : 'upgrade_required',
};
}

export async function submitPaymentRequest(input: {
userEmail: string;
provider: PaymentProvider;
planRequested: Exclude<PlanTier, 'free'>;
billingCycle: BillingCycle;
amountPkr?: number | null;
amountUsdCents?: number | null;
referenceId: string;
proofUrl?: string | null;
}): Promise<StoredPayment> {
const user = await upsertGoogleUser({ email: input.userEmail });
const id = crypto.randomUUID();
const nowIso = new Date().toISOString();
const referenceId = input.referenceId.trim();
const proofUrl = input.proofUrl?.trim() || null;

if (hasDatabaseUrl()) {
const rows = await queryPg(
  `INSERT INTO "Payment" (
     id, "userId", "userEmail", provider, "planRequested", "billingCycle",
     "amountPkr", "amountUsdCents", "referenceId", "proofUrl", status, "createdAt"
   ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,'pending',$11) RETURNING *`,
  [
    id,
    user.id,
    user.email,
    input.provider,
    input.planRequested,
    input.billingCycle,
    input.amountPkr ?? null,
    input.amountUsdCents ?? null,
    referenceId,
    proofUrl,
    nowIso,
  ]
);
return mapPaymentRow(rows[0]);
}

const state = await readDb();
const payment: StoredPayment = {
id,
userId: user.id,
userEmail: user.email,
provider: input.provider,
planRequested: input.planRequested,
billingCycle: input.billingCycle,
amountPkr: input.amountPkr ?? null,
amountUsdCents: input.amountUsdCents ?? null,
referenceId,
proofUrl,
status: 'pending',
adminNote: null,
reviewedBy: null,
reviewedAt: null,
createdAt: nowIso,
};
state.payments.unshift(payment);
await writeDb(state);
return payment;
}

export async function reviewPaymentRequest(input: {
paymentId: string;
decision: 'verified' | 'rejected';
adminId: string;
adminEmail: string;
adminNote?: string | null;
}): Promise<StoredPayment> {
const now = new Date();
const nowIso = now.toISOString();

if (hasDatabaseUrl()) {
const rows = await queryPg('SELECT * FROM "Payment" WHERE id = $1 LIMIT 1', [input.paymentId]);
if (rows.length === 0) {
  throw new Error('Payment request not found');
}
const payment = mapPaymentRow(rows[0]);
const updatedRows = await queryPg(
  `UPDATE "Payment"
   SET status = $1, "adminNote" = $2, "reviewedBy" = $3, "reviewedAt" = $4
   WHERE id = $5 RETURNING *`,
  [input.decision, input.adminNote?.trim() || null, input.adminEmail, nowIso, payment.id]
);
const updated = mapPaymentRow(updatedRows[0]);

if (input.decision === 'verified' && payment.userId) {
  const periodEnd = new Date(now);
  if (payment.billingCycle === 'yearly') {
    periodEnd.setFullYear(periodEnd.getFullYear() + 1);
  } else {
    periodEnd.setMonth(periodEnd.getMonth() + 1);
  }
  await queryPg(
    `UPDATE "User"
     SET plan = $1, "billingCycle" = $2, "isActiveSubscription" = true,
         "periodStart" = $3, "periodEnd" = $4
     WHERE id = $5`,
    [payment.planRequested, payment.billingCycle, nowIso, periodEnd.toISOString(), payment.userId]
  );
}

await queryPg(
  `INSERT INTO "AuditLog" (id, "actorEmail", action, "targetId", metadata, "createdAt")
   VALUES ($1, $2, $3, $4, $5::jsonb, $6)`,
  [
    crypto.randomUUID(),
    input.adminEmail,
    input.decision === 'verified' ? 'PAYMENT_APPROVED' : 'PAYMENT_REJECTED',
    payment.id,
    JSON.stringify({
      adminId: input.adminId,
      userEmail: payment.userEmail,
      provider: payment.provider,
      planRequested: payment.planRequested,
      referenceId: payment.referenceId,
    }),
    nowIso,
  ]
);
return updated;
}

const state = await readDb();
const payment = state.payments.find((p) => p.id === input.paymentId);
if (!payment) {
throw new Error('Payment request not found');
}

payment.status = input.decision;
payment.adminNote = input.adminNote?.trim() || null;
payment.reviewedBy = input.adminEmail;
payment.reviewedAt = nowIso;

if (input.decision === 'verified') {
const user = state.users.find((u) => u.id === payment.userId || u.email === payment.userEmail);
if (user) {
  const periodEnd = new Date(now);
  if (payment.billingCycle === 'yearly') {
    periodEnd.setFullYear(periodEnd.getFullYear() + 1);
  } else {
    periodEnd.setMonth(periodEnd.getMonth() + 1);
  }
  user.plan = payment.planRequested;
  user.billingCycle = payment.billingCycle;
  user.isActiveSubscription = true;
  user.periodStart = nowIso;
  user.periodEnd = periodEnd.toISOString();
}
}

state.auditLogs.unshift({
id: crypto.randomUUID(),
adminId: input.adminId,
adminEmail: input.adminEmail,
action: input.decision === 'verified' ? 'PAYMENT_APPROVED' : 'PAYMENT_REJECTED',
targetId: payment.id,
details: {
  userEmail: payment.userEmail,
  provider: payment.provider,
  planRequested: payment.planRequested,
  referenceId: payment.referenceId,
},
createdAt: nowIso,
});

await writeDb(state);
return payment;
}

export async function listAdminOverview(): Promise<EntitlementsDatabase> {
if (hasDatabaseUrl()) {
const [usersRows, usageRows, paymentRows, auditRows] = await Promise.all([
  queryPg('SELECT * FROM "User" ORDER BY "createdAt" DESC'),
  queryPg('SELECT * FROM "TrialUsage" ORDER BY "updatedAt" DESC'),
  queryPg('SELECT * FROM "Payment" ORDER BY "createdAt" DESC'),
  queryPg('SELECT * FROM "AuditLog" ORDER BY "createdAt" DESC'),
]);

return {
  users: usersRows.map(mapUserRow),
  trialUsages: usageRows.map((row) => ({
    userId: String(row.userId),
    toolSlug: String(row.toolSlug),
    usedCount: Number(row.usedCount ?? 0),
    maxAllowed: Number(row.maxAllowed ?? ADVANCE_TOOL_TRIAL_LIMIT),
    updatedAt: row.updatedAt ? new Date(String(row.updatedAt)).toISOString() : new Date().toISOString(),
  })),
  payments: paymentRows.map(mapPaymentRow),
  auditLogs: auditRows.map((row) => {
    const meta = (row.metadata && typeof row.metadata === 'object' ? row.metadata : {}) as Record<string, unknown>;
    return {
      id: String(row.id),
      adminId: String(meta.adminId ?? ''),
      adminEmail: String(row.actorEmail ?? ''),
      action: (String(row.action) as AuditLogEntry['action']) ?? 'PAYMENT_APPROVED',
      targetId: String(row.targetId ?? ''),
      details: {
        userEmail: meta.userEmail ? String(meta.userEmail) : null,
        provider: meta.provider ? String(meta.provider) : null,
        planRequested: meta.planRequested ? String(meta.planRequested) : null,
        referenceId: meta.referenceId ? String(meta.referenceId) : null,
      },
      createdAt: row.createdAt ? new Date(String(row.createdAt)).toISOString() : new Date().toISOString(),
    };
  }),
};
}

return readDb();
}
