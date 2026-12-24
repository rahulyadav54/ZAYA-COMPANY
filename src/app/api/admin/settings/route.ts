import { NextResponse } from 'next/server';
import { getAdminSupabase, logAdminAudit, verifyAdminRequest } from '@/lib/adminAuth';

export async function GET() {
  try {
    const db = getAdminSupabase();
    const { data, error } = await db.from('site_settings').select('*');
    if (error) {
      return NextResponse.json({ success: true, settings: {}, tableMissing: true });
    }

    const settings: Record<string, unknown> = {};
    for (const row of data || []) {
      settings[row.key] = row.value;
    }

    return NextResponse.json({ success: true, settings });
  } catch {
    return NextResponse.json({ success: true, settings: {} });
  }
}

export async function PUT(request: Request) {
  try {
    const auth = await verifyAdminRequest(request, 'super_admin');
    if (!auth.authorized) {
      return NextResponse.json({ success: false, error: auth.error }, { status: 403 });
    }

    const body = (await request.json()) as { key?: string; value?: unknown };
    if (!body.key) {
      return NextResponse.json({ success: false, error: 'Missing setting key' }, { status: 400 });
    }

    const db = getAdminSupabase();
    const { error } = await db.from('site_settings').upsert({
      key: body.key,
      value: body.value ?? {},
      updated_by: auth.actorEmail,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    await logAdminAudit({
      actorId: auth.actorId,
      actorEmail: auth.actorEmail,
      actorRole: auth.adminRole,
      action: 'update',
      entityType: 'site_setting',
      entityId: body.key,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to save settings';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
