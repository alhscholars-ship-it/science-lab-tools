import { NextRequest, NextResponse } from 'next/server';
import {
  consumeAdvanceToolTrial,
  getEntitlementSnapshot,
  upsertGoogleUser,
} from '@/lib/entitlements/store';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      email?: string | null;
      name?: string;
      toolSlug?: string;
      isAdvanceTool?: boolean;
      consume?: boolean;
    };

    const toolSlug = body.toolSlug?.trim();
    if (!toolSlug) {
      return NextResponse.json({ error: 'toolSlug is required' }, { status: 400 });
    }

    const email = body.email?.trim().toLowerCase() || null;
    const isAdvanceTool = Boolean(body.isAdvanceTool);

    if (email && isAdvanceTool) {
      await upsertGoogleUser({ email, name: body.name });
    }

    if (body.consume && isAdvanceTool) {
      if (!email) {
        return NextResponse.json(
          { error: 'Google login required to use advance tools' },
          { status: 401 }
        );
      }
      const snapshot = await consumeAdvanceToolTrial({ userEmail: email, toolSlug });
      return NextResponse.json(snapshot, {
        status: snapshot.access === 'upgrade_required' ? 402 : 200,
      });
    }

    const snapshot = await getEntitlementSnapshot({
      userEmail: email,
      toolSlug,
      isAdvanceTool,
    });

    return NextResponse.json(snapshot);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
