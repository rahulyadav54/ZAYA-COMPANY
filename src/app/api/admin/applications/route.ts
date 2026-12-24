import { NextResponse } from 'next/server';
import { getAdminSupabase, logAdminAudit, verifyAdminRequest } from '@/lib/adminAuth';

export async function GET(request: Request) {
  const start = performance.now();
  try {
    const db = getAdminSupabase();
    const { searchParams } = new URL(request.url);
    const pageParam = searchParams.get('page');
    const limitParam = searchParams.get('limit');
    const search = (searchParams.get('search') || '').trim();
    const status = (searchParams.get('status') || '').trim();
    const sort = searchParams.get('sort') || 'created_at.desc';

    const [sortCol, sortDir] = sort.split('.');
    const allowedSortCols = new Set(['created_at', 'applied_at', 'full_name', 'status', 'position']);
    const orderCol = allowedSortCols.has(sortCol) ? sortCol : 'created_at';
    const ascending = sortDir === 'asc';

    let query = db
      .from('applications')
      .select('*', { count: 'exact' })
      .not('email', 'ilike', '%@zayacodehub.com');

    if (status && status !== 'all') {
      query = query.eq('status', status);
    }

    if (search) {
      query = query.or(
        `full_name.ilike.%${search}%,email.ilike.%${search}%,position.ilike.%${search}%`
      );
    }

    query = query.order(orderCol, { ascending });

    if (pageParam) {
      const page = Math.max(1, parseInt(pageParam, 10) || 1);
      const limit = Math.min(100, Math.max(1, parseInt(limitParam || '20', 10) || 20));
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);

      const { data, count, error } = await query;
      if (error) {
        return NextResponse.json({ success: false, error: error.message, applications: [] }, { status: 500 });
      }
      const queryTimeMs = Math.round(performance.now() - start);
      return NextResponse.json(
        {
          success: true,
          applications: data || [],
          pagination: {
            page,
            limit,
            total: count || 0,
            totalPages: Math.max(1, Math.ceil((count || 0) / limit)),
          },
          queryTimeMs,
        },
        { headers: { 'Server-Timing': `db;dur=${queryTimeMs}` } }
      );
    }

    // Backward-compatible unpaginated shape (capped at 200 for safety)
    const { data, count, error } = await query.limit(200);
    if (error) {
      return NextResponse.json({ success: false, error: error.message, applications: [] }, { status: 500 });
    }
    const queryTimeMs = Math.round(performance.now() - start);
    return NextResponse.json(
      { success: true, applications: data || [], total: count || (data?.length ?? 0), queryTimeMs },
      { headers: { 'Server-Timing': `db;dur=${queryTimeMs}` } }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to fetch applications';
    return NextResponse.json({ success: false, error: message, applications: [] }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const auth = await verifyAdminRequest(request, 'manager');
    if (!auth.authorized) {
      return NextResponse.json({ success: false, error: auth.error }, { status: 403 });
    }
    const body = await request.json();
    const db = getAdminSupabase();
    const { data, error } = await db.from('applications').insert([body]).select().single();
    if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });

    await logAdminAudit({
      actorId: auth.actorId,
      actorEmail: auth.actorEmail,
      actorRole: auth.adminRole,
      action: 'create',
      entityType: 'application',
      entityId: data?.id,
      details: { email: data?.email, position: data?.position },
    });

    return NextResponse.json({ success: true, application: data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to create application';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const auth = await verifyAdminRequest(request, 'reviewer');
    if (!auth.authorized) {
      return NextResponse.json({ success: false, error: auth.error }, { status: 403 });
    }
    const body = await request.json();
    const { id, ids, ...updates } = body as { id?: string; ids?: string[]; [key: string]: unknown };
    const db = getAdminSupabase();

    if (Array.isArray(ids) && ids.length > 0) {
      const { error } = await db.from('applications').update(updates).in('id', ids);
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });
      await logAdminAudit({
        actorId: auth.actorId,
        actorEmail: auth.actorEmail,
        actorRole: auth.adminRole,
        action: 'bulk_update',
        entityType: 'application',
        details: { count: ids.length, updates },
      });
      return NextResponse.json({ success: true, updatedCount: ids.length });
    }

    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing application ID' }, { status: 400 });
    }

    const { data, error } = await db.from('applications').update(updates).eq('id', id).select().single();
    if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });

    await logAdminAudit({
      actorId: auth.actorId,
      actorEmail: auth.actorEmail,
      actorRole: auth.adminRole,
      action: 'update',
      entityType: 'application',
      entityId: id,
      details: updates,
    });

    return NextResponse.json({ success: true, application: data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update application';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const auth = await verifyAdminRequest(request, 'super_admin');
    if (!auth.authorized) {
      return NextResponse.json({ success: false, error: auth.error }, { status: 403 });
    }
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const idsParam = searchParams.get('ids');
    const db = getAdminSupabase();

    if (idsParam) {
      const ids = idsParam.split(',').map((s) => s.trim()).filter(Boolean);
      const { error } = await db.from('applications').delete().in('id', ids);
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });
      await logAdminAudit({
        actorId: auth.actorId,
        actorEmail: auth.actorEmail,
        actorRole: auth.adminRole,
        action: 'bulk_delete',
        entityType: 'application',
        details: { count: ids.length },
      });
      return NextResponse.json({ success: true, deletedCount: ids.length });
    }

    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing application ID' }, { status: 400 });
    }

    const { error } = await db.from('applications').delete().eq('id', id);
    if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });

    await logAdminAudit({
      actorId: auth.actorId,
      actorEmail: auth.actorEmail,
      actorRole: auth.adminRole,
      action: 'delete',
      entityType: 'application',
      entityId: id,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to delete application';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
