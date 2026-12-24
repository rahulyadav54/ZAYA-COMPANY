import { NextResponse } from 'next/server';
import { getAdminSupabase } from '@/lib/adminAuth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = (searchParams.get('q') || '').trim();
    if (!q) {
      return NextResponse.json({ success: true, results: [] });
    }

    const db = getAdminSupabase();
    const [appsRes, internsRes, jobsRes, postsRes, messagesRes] = await Promise.all([
      db
        .from('applications')
        .select('id, full_name, email, position, status')
        .or(`full_name.ilike.%${q}%,email.ilike.%${q}%,position.ilike.%${q}%`)
        .limit(4),
      db
        .from('profiles')
        .select('id, full_name, email, position, intern_id')
        .eq('role', 'intern')
        .or(`full_name.ilike.%${q}%,email.ilike.%${q}%,intern_id.ilike.%${q}%`)
        .limit(4),
      db
        .from('jobs')
        .select('id, title, category, location')
        .ilike('title', `%${q}%`)
        .limit(3),
      db
        .from('posts')
        .select('id, title, category')
        .ilike('title', `%${q}%`)
        .limit(3),
      db
        .from('contact_messages')
        .select('id, name, email, subject')
        .or(`name.ilike.%${q}%,email.ilike.%${q}%,subject.ilike.%${q}%`)
        .limit(3),
    ]);

    const results = [
      ...(appsRes.data || []).map((a) => ({
        id: a.id,
        type: 'Application',
        title: a.full_name || a.email,
        subtitle: `${a.position} · ${a.status}`,
        href: '/admin/applications',
      })),
      ...(internsRes.data || []).map((i) => ({
        id: i.id,
        type: 'Intern',
        title: i.full_name || i.email,
        subtitle: `${i.position || 'Intern'} · ${i.intern_id || i.email}`,
        href: `/admin/interns/${i.id}`,
      })),
      ...(jobsRes.data || []).map((j) => ({
        id: j.id,
        type: 'Career',
        title: j.title,
        subtitle: `${j.category || 'Role'} · ${j.location || 'Remote'}`,
        href: '/admin/careers',
      })),
      ...(postsRes.data || []).map((p) => ({
        id: p.id,
        type: 'Magazine',
        title: p.title,
        subtitle: p.category || 'Article',
        href: '/admin/magazine',
      })),
      ...(messagesRes.data || []).map((m) => ({
        id: m.id,
        type: 'Message',
        title: m.name || m.email,
        subtitle: m.subject || 'Contact inquiry',
        href: '/admin/messages',
      })),
    ];

    return NextResponse.json({ success: true, results });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Search failed';
    return NextResponse.json({ success: false, error: message, results: [] }, { status: 500 });
  }
}
