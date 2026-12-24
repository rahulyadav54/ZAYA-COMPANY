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
    const sort = searchParams.get('sort') || 'created_at.desc';

    const [sortCol, sortDir] = sort.split('.');
    const allowedSortCols = new Set(['created_at', 'full_name', 'last_login', 'position']);
    const orderCol = allowedSortCols.has(sortCol) ? sortCol : 'created_at';
    const ascending = sortDir === 'asc';

    // Fast server-paginated path when ?page= is provided
    if (pageParam) {
      const page = Math.max(1, parseInt(pageParam, 10) || 1);
      const limit = Math.min(100, Math.max(1, parseInt(limitParam || '20', 10) || 20));
      const from = (page - 1) * limit;
      const to = from + limit - 1;

      let query = db
        .from('profiles')
        .select('*', { count: 'exact' })
        .eq('role', 'intern');

      if (search) {
        query = query.or(
          `full_name.ilike.%${search}%,email.ilike.%${search}%,position.ilike.%${search}%,intern_id.ilike.%${search}%`
        );
      }

      const { data, count, error } = await query.order(orderCol, { ascending }).range(from, to);
      if (error) {
        return NextResponse.json({ success: false, error: error.message, interns: [] }, { status: 500 });
      }

      const normalized = (data || []).map((p) => ({
        ...p,
        full_name: p.full_name || 'Intern',
        position: p.position || p.department || 'Intern',
        joining_date: p.joining_date || p.created_at || new Date().toISOString().split('T')[0],
        intern_id: p.intern_id || `ZCH-2026-${String(p.id).slice(0, 4).toUpperCase()}`,
      }));

      const queryTimeMs = Math.round(performance.now() - start);
      return NextResponse.json(
        {
          success: true,
          interns: normalized,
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

    // Backward-compatible unpaginated merge (parallelized & bounded)
    const [profRes, appRes] = await Promise.all([
      db
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(200),
      db
        .from('applications')
        .select('id, full_name, email, position, phone, created_at')
        .eq('status', 'accepted')
        .order('created_at', { ascending: false })
        .limit(200),
    ]);

    const internMap = new Map<string, Record<string, unknown>>();
    for (const p of profRes.data || []) {
      if (p.email) {
        internMap.set(p.email.toLowerCase().trim(), {
          id: p.id,
          full_name: p.full_name || 'Intern',
          email: p.email,
          role: p.role || 'intern',
          position: p.position || 'Internship',
          phone: p.phone || '',
          joining_date: p.joining_date || p.created_at || new Date().toISOString().split('T')[0],
          intern_id: p.intern_id || `ZCH-2026-${String(p.id).slice(0, 4).toUpperCase()}`,
          last_login: p.last_login,
          login_count: p.login_count,
        });
      }
    }

    for (const a of appRes.data || []) {
      const emailKey = (a.email || '').toLowerCase().trim();
      if (!emailKey) continue;
      const cleanName = (a.full_name || 'intern').toLowerCase().trim().replace(/[^a-z0-9\s]/g, '');
      const parts = cleanName.split(/\s+/).filter(Boolean);
      const officialEmail = parts.length > 0 ? `${parts.join('')}@zayacodehub.com` : emailKey;
      const existing = internMap.get(emailKey) || internMap.get(officialEmail);
      if (!existing) {
        internMap.set(officialEmail, {
          id: a.id || `app-${Date.now()}`,
          full_name: a.full_name || 'Accepted Candidate',
          email: officialEmail,
          personal_email: a.email,
          role: 'intern',
          position: a.position || 'Internship',
          phone: a.phone || '',
          joining_date: a.created_at
            ? new Date(a.created_at).toISOString().split('T')[0]
            : new Date().toISOString().split('T')[0],
          intern_id: `ZCH-2026-${String(a.id).slice(0, 4).toUpperCase()}`,
        });
      }
    }

    const queryTimeMs = Math.round(performance.now() - start);
    return NextResponse.json(
      { success: true, interns: Array.from(internMap.values()), queryTimeMs },
      { headers: { 'Server-Timing': `db;dur=${queryTimeMs}` } }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to fetch interns';
    return NextResponse.json({ success: false, error: message, interns: [] }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const auth = await verifyAdminRequest(request, 'manager');
    if (!auth.authorized) {
      return NextResponse.json({ success: false, error: auth.error }, { status: 403 });
    }
    const body = await request.json();
    const { id, ...updates } = body as { id?: string; [key: string]: unknown };
    if (!id) return NextResponse.json({ success: false, error: 'Missing intern ID' }, { status: 400 });

    const db = getAdminSupabase();
    const { data, error } = await db.from('profiles').update(updates).eq('id', id).select().single();
    if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });

    await logAdminAudit({
      actorId: auth.actorId,
      actorEmail: auth.actorEmail,
      actorRole: auth.adminRole,
      action: 'update',
      entityType: 'intern',
      entityId: id,
      details: updates,
    });

    return NextResponse.json({ success: true, intern: data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update intern';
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
    if (!id) return NextResponse.json({ success: false, error: 'Missing intern ID' }, { status: 400 });

    const db = getAdminSupabase();
    const { error } = await db.from('profiles').delete().eq('id', id);
    if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });

    await logAdminAudit({
      actorId: auth.actorId,
      actorEmail: auth.actorEmail,
      actorRole: auth.adminRole,
      action: 'delete',
      entityType: 'intern',
      entityId: id,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to delete intern';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
