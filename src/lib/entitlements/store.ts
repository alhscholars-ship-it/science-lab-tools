// EROFS_SAFE_STORE
import os from 'node:os';

const MEMORY_STORE_KEY = '__science_lab_entitlements_memory__';
function getMemoryStore(): string | null {
  const g = globalThis as Record<string, unknown>;
  return typeof g[MEMORY_STORE_KEY] === 'string' ? (g[MEMORY_STORE_KEY] as string) : null;
}
function setMemoryStore(raw: string): void {
  const g = globalThis as Record<string, unknown>;
  g[MEMORY_STORE_KEY] = raw;
}
function resolveEntitlementsFile(): string {
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return path.join(os.tmpdir(), 'science-lab-tools', 'entitlements.json');
  }
  return path.join(process.cwd(), '.local-data', 'entitlements.json');
}

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  ADVANCE_TOOL_TRIAL_LIMIT,
  type BillingCycle,
  type EntitlementSnapshot,
  type PaymentProvider,
  type PaymentStatus,
  type PlanTier,
  type UserRole,
} from './types';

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

async function readDb(): Promise<EntitlementsDatabase> {
  try {
    const raw = await readFile(DATA_FILE, 'utf8');
    return JSON.parse(raw) as EntitlementsDatabase;
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

async function writeDb(db: EntitlementsDatabase): Promise<void> {
  await mkdir(path.dirname(DATA_FILE), { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(db, null, 2), 'utf8');
}

function isSubscriptionActive(user: StoredUser): boolean {
  if (!user.isActiveSubscription || user.plan === 'free' || !user.periodEnd) {
    return false;
  }
  return new Date(user.periodEnd).getTime() > Date.now();
}

export async function upsertGoogleUser(input: {
  email: string;
  name?: string;
  role?: UserRole;
}): Promise<StoredUser> {
  const db = await readDb();
  const normalizedEmail = input.email.trim().toLowerCase();
  const existing = db.users.find((u) => u.email === normalizedEmail);

  if (existing) {
    if (input.name && existing.name !== input.name) {
      existing.name = input.name;
      await writeDb(db);
    }
    return existing;
  }

  const newUser: StoredUser = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    name: input.name?.trim() || normalizedEmail.split('@')[0],
    role: input.role ?? 'user',
    plan: 'free',
    billingCycle: 'monthly',
    isActiveSubscription: false,
    periodStart: null,
    periodEnd: null,
    createdAt: new Date().toISOString(),
  };

  db.users.push(newUser);
  await writeDb(db);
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

  const db = await readDb();
  const user = db.users.find((u) => u.email === input.userEmail!.trim().toLowerCase());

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

  const usage = db.trialUsages.find(
    (t) => t.userId === user.id && t.toolSlug === input.toolSlug
  );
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
  const db = await readDb();
  const user = db.users.find((u) => u.email === input.userEmail.trim().toLowerCase());
  if (!user) {
    throw new Error('Login required before using advance tools');
  }

  if (isSubscriptionActive(user)) {
    return getEntitlementSnapshot({
      userEmail: user.email,
      toolSlug: input.toolSlug,
      isAdvanceTool: true,
    });
  }

  let usage = db.trialUsages.find(
    (t) => t.userId === user.id && t.toolSlug === input.toolSlug
  );

  if (!usage) {
    usage = {
      userId: user.id,
      toolSlug: input.toolSlug,
      usedCount: 0,
      maxAllowed: ADVANCE_TOOL_TRIAL_LIMIT,
      updatedAt: new Date().toISOString(),
    };
    db.trialUsages.push(usage);
  }

  if (usage.usedCount >= usage.maxAllowed) {
    return {
      userId: user.id,
      email: user.email,
      role: user.role,
      plan: user.plan,
      isActiveSubscription: false,
      periodEnd: user.periodEnd,
      toolSlug: input.toolSlug,
      usedTrials: usage.usedCount,
      remainingTrials: 0,
      requiresLogin: false,
      access: 'upgrade_required',
    };
  }

  usage.usedCount += 1;
  usage.updatedAt = new Date().toISOString();
  await writeDb(db);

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
  const db = await readDb();
  const user = await upsertGoogleUser({ email: input.userEmail });

  const payment: StoredPayment = {
    id: crypto.randomUUID(),
    userId: user.id,
    userEmail: user.email,
    provider: input.provider,
    planRequested: input.planRequested,
    billingCycle: input.billingCycle,
    amountPkr: input.amountPkr ?? null,
    amountUsdCents: input.amountUsdCents ?? null,
    referenceId: input.referenceId.trim(),
    proofUrl: input.proofUrl?.trim() || null,
    status: 'pending',
    adminNote: null,
    reviewedBy: null,
    reviewedAt: null,
    createdAt: new Date().toISOString(),
  };

  db.payments.unshift(payment);
  await writeDb(db);
  return payment;
}

export async function reviewPaymentRequest(input: {
  paymentId: string;
  decision: 'verified' | 'rejected';
  adminId: string;
  adminEmail: string;
  adminNote?: string;
}): Promise<StoredPayment> {
  const db = await readDb();
  const payment = db.payments.find((p) => p.id === input.paymentId);
  if (!payment || payment.status !== 'pending') {
    throw new Error('Payment not found or already reviewed');
  }

  payment.status = input.decision;
  payment.adminNote = input.adminNote?.trim() || null;
  payment.reviewedBy = input.adminEmail;
  payment.reviewedAt = new Date().toISOString();

  if (input.decision === 'verified') {
    const user = db.users.find((u) => u.id === payment.userId);
    if (user) {
      const now = new Date();
      const periodEnd = new Date(now);
      if (payment.billingCycle === 'yearly') {
        periodEnd.setFullYear(periodEnd.getFullYear() + 1);
      } else {
        periodEnd.setMonth(periodEnd.getMonth() + 1);
      }
      user.plan = payment.planRequested;
      user.billingCycle = payment.billingCycle;
      user.isActiveSubscription = true;
      user.periodStart = now.toISOString();
      user.periodEnd = periodEnd.toISOString();
    }
  }

  db.auditLogs.unshift({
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
    createdAt: new Date().toISOString(),
  });

  await writeDb(db);
  return payment;
}

export async function listAdminOverview(): Promise<EntitlementsDatabase> {
  return readDb();
}
