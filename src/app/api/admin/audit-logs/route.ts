import { NextResponse } from 'next/server';
import { getAdminSupabase } from '@/lib/adminAuth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '30', 10) || 30));
    const db = getAdminSupabase();

    const { data, error } = await db
      .from('admin_audit_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      // Graceful fallback if migration_admin_performance_rbac.sql hasn't been executed yet
      return NextResponse.json({ success: true, logs: [], tableMissing: true });
    }

    return NextResponse.json({ success: true, logs: data || [] });
  } catch {
    return NextResponse.json({ success: true, logs: [] });
  }
}
