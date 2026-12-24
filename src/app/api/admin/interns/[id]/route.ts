import { NextResponse } from 'next/server';
import { getAdminSupabase } from '@/lib/adminAuth';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const start = performance.now();
  try {
    const { id } = await context.params;
    const targetId = decodeURIComponent(id || '').trim();
    if (!targetId) {
      return NextResponse.json({ success: false, error: 'Missing intern ID' }, { status: 400 });
    }

    const db = getAdminSupabase();
    const isUuid = UUID_REGEX.test(targetId);

    // 1. Query profiles and applications in parallel for the single intern
    const profileFilter = isUuid
      ? `id.eq.${targetId},intern_id.ilike.${targetId},email.ilike.${targetId}`
      : `intern_id.ilike.${targetId},email.ilike.${targetId}`;

    const [profRes, appRes] = await Promise.all([
      db.from('profiles').select('*').or(profileFilter).limit(1).maybeSingle(),
      db.from('applications').select('*').or(profileFilter).limit(1).maybeSingle(),
    ]);

    let intern: Record<string, unknown> | null = profRes.data;
    if (!intern && appRes.data) {
      const a = appRes.data;
      intern = {
        id: a.id || a.intern_id,
        full_name: a.full_name,
        email: a.email,
        position: a.position || 'Intern',
        created_at: a.created_at || a.applied_at || new Date().toISOString(),
        intern_id: a.intern_id,
      };
    }

    if (!intern) {
      return NextResponse.json({ success: false, error: 'Intern not found' }, { status: 404 });
    }

    const queryId = String(intern.id || intern.intern_id || targetId);
    const internEmail = String(intern.email || intern.personal_email || '').toLowerCase().trim();

    const taskOr = [`intern_id.eq.${queryId}`];
    if (internEmail) taskOr.push(`intern_email.eq.${internEmail}`);

    const subOr = [`intern_id.eq.${queryId}`];
    if (internEmail) subOr.push(`intern_email.eq.${internEmail}`);

    // 2. Fetch tasks & submissions in parallel
    const [tasksRes, subsRes] = await Promise.all([
      db.from('tasks').select('*').or(taskOr.join(',')).order('created_at', { ascending: false }).limit(100),
      db.from('submissions').select('*').or(subOr.join(',')).order('submitted_at', { ascending: false }).limit(100),
    ]);

    const queryTimeMs = Math.round(performance.now() - start);
    return NextResponse.json(
      {
        success: true,
        intern,
        tasks: tasksRes.data || [],
        submissions: subsRes.data || [],
        queryTimeMs,
      },
      { headers: { 'Server-Timing': `db;dur=${queryTimeMs}` } }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to load intern profile';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
