import { NextRequest, NextResponse } from 'next/server';
import { submitPaymentRequest, reviewPaymentRequest } from '@/lib/entitlements/store';
import type { BillingCycle, PaymentProvider, PlanTier } from '@/lib/entitlements/types';

const ALLOWED_PROVIDERS: PaymentProvider[] = [
  'jazzcash',
  'easypaisa',
  'meezan_transfer',
  'global_mor',
];

const ALLOWED_PLANS: Exclude<PlanTier, 'free'>[] = ['student_pro', 'teacher_pro'];
const ALLOWED_CYCLES: BillingCycle[] = ['monthly', 'yearly'];

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      email?: string;
      provider?: PaymentProvider;
      planRequested?: Exclude<PlanTier, 'free'>;
      billingCycle?: BillingCycle;
      amountPkr?: number;
      amountUsdCents?: number;
      referenceId?: string;
      proofUrl?: string;
    };

    const email = body.email?.trim().toLowerCase();
    const referenceId = body.referenceId?.trim();

    if (!email || !referenceId) {
      return NextResponse.json(
        { error: 'email and referenceId (TID) are required' },
        { status: 400 }
      );
    }

    if (!body.provider || !ALLOWED_PROVIDERS.includes(body.provider)) {
      return NextResponse.json({ error: 'Invalid payment provider' }, { status: 400 });
    }

    if (!body.planRequested || !ALLOWED_PLANS.includes(body.planRequested)) {
      return NextResponse.json({ error: 'Invalid planRequested' }, { status: 400 });
    }

    const billingCycle: BillingCycle =
      body.billingCycle && ALLOWED_CYCLES.includes(body.billingCycle)
        ? body.billingCycle
        : 'monthly';

    const payment = await submitPaymentRequest({
      userEmail: email,
      provider: body.provider,
      planRequested: body.planRequested,
      billingCycle,
      amountPkr: typeof body.amountPkr === 'number' ? body.amountPkr : null,
      amountUsdCents: typeof body.amountUsdCents === 'number' ? body.amountUsdCents : null,
      referenceId,
      proofUrl: body.proofUrl ?? null,
    });

    let unlocked = false;
    if (process.env.INSTANT_PAYMENT_UNLOCK === "true" && payment?.id) {
      try {
        await reviewPaymentRequest({
          paymentId: payment.id,
          decision: "verified",
          adminId: "auto-unlock",
          adminEmail: "auto-unlock@sciencecalchub.com",
          adminNote: "Auto-verified on payment TID submit",
        });
        unlocked = true;
      } catch {
        unlocked = false;
      }
    }

    return NextResponse.json({ success: true, unlocked, payment }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
