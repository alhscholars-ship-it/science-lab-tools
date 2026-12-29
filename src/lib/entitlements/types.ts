export type PlanTier = 'free' | 'student_pro' | 'teacher_pro';

export type BillingCycle = 'monthly' | 'yearly';

export type PaymentProvider =
  | 'jazzcash'
  | 'easypaisa'
  | 'meezan_transfer'
  | 'global_mor';

export type PaymentStatus = 'pending' | 'verified' | 'rejected';

export type UserRole = 'user' | 'admin';

export interface PlanPricing {
  tier: Exclude<PlanTier, 'free'>;
  monthlyUsd: number;
  yearlyUsd: number;
  trialLimitPerAdvanceTool: number;
}

export const PLAN_PRICING: Record<Exclude<PlanTier, 'free'>, PlanPricing> = {
  student_pro: {
    tier: 'student_pro',
    monthlyUsd: 2.99,
    yearlyUsd: 24,
    trialLimitPerAdvanceTool: 1,
  },
  teacher_pro: {
    tier: 'teacher_pro',
    monthlyUsd: 7.99,
    yearlyUsd: 69,
    trialLimitPerAdvanceTool: 1,
  },
};

export const ADVANCE_TOOL_TRIAL_LIMIT = 3;

export interface EntitlementSnapshot {
  userId: string | null;
  email: string | null;
  role: UserRole;
  plan: PlanTier;
  isActiveSubscription: boolean;
  periodEnd: string | null;
  toolSlug: string;
  usedTrials: number;
  remainingTrials: number;
  requiresLogin: boolean;
  access: 'free_core' | 'trial_allowed' | 'subscribed' | 'upgrade_required';
}
