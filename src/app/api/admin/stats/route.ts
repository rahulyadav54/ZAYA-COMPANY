import { NextResponse } from 'next/server';
import { getAdminSupabase } from '@/lib/adminAuth';

export async function GET() {
  const start = performance.now();

  try {
    const db = getAdminSupabase();
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString();

    // Run all COUNT, trend, and limited preview queries in parallel (zero full-table scans)
    const [
      totalAppsRes,
      pendingAppsRes,
      acceptedAppsRes,
      appsLast7dRes,
      appsPrev7dRes,
      totalInternsRes,
      activeInterns7dRes,
      pendingSubsRes,
      approvedSubsRes,
      paidSubsRes,
      placementPaidRes,
      messagesCountRes,
      jobsCountRes,
      recentAppsRes,
      recentActiveInternsRes,
      recentMessagesRes,
      recentSubsRes,
      apps14dRowsRes,
      paidSubs14dRowsRes,
    ] = await Promise.all([
      db.from('applications').select('id', { count: 'exact', head: true }).not('email', 'ilike', '%@zayacodehub.com'),
      db.from('applications').select('id', { count: 'exact', head: true }).eq('status', 'pending').not('email', 'ilike', '%@zayacodehub.com'),
      db.from('applications').select('id', { count: 'exact', head: true }).eq('status', 'accepted').not('email', 'ilike', '%@zayacodehub.com'),
      db.from('applications').select('id', { count: 'exact', head: true }).gte('created_at', sevenDaysAgo).not('email', 'ilike', '%@zayacodehub.com'),
      db
        .from('applications')
        .select('id', { count: 'exact', head: true })
        .gte('created_at', fourteenDaysAgo)
        .lt('created_at', sevenDaysAgo)
        .not('email', 'ilike', '%@zayacodehub.com'),
      db.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'intern'),
      db
        .from('profiles')
        .select('id', { count: 'exact', head: true })
        .eq('role', 'intern')
        .gte('last_login', sevenDaysAgo),
      db.from('submissions').select('id', { count: 'exact', head: true }).eq('review_status', 'pending'),
      db.from('submissions').select('id', { count: 'exact', head: true }).eq('review_status', 'approved'),
      db.from('submissions').select('id', { count: 'exact', head: true }).eq('payment_status', 'paid'),
      db.from('placement_purchases').select('amount').eq('status', 'paid'),
      db.from('contact_messages').select('id', { count: 'exact', head: true }),
      db.from('jobs').select('id', { count: 'exact', head: true }).eq('is_active', true),
      db
        .from('applications')
        .select('id, full_name, email, position, status, created_at, applied_at')
        .order('created_at', { ascending: false })
        .limit(6),
      db
        .from('profiles')
        .select('id, full_name, email, position, last_login, login_count')
        .eq('role', 'intern')
        .not('last_login', 'is', null)
        .order('last_login', { ascending: false })
        .limit(5),
      db
        .from('contact_messages')
        .select('id, name, email, subject, created_at')
        .order('created_at', { ascending: false })
        .limit(4),
      db
        .from('submissions')
        .select('id, cert_full_name, intern_email, task_title, review_status, payment_status, submitted_at')
        .order('submitted_at', { ascending: false })
        .limit(4),
      db
        .from('applications')
        .select('created_at')
        .gte('created_at', sevenDaysAgo)
        .order('created_at', { ascending: true }),
      db
        .from('submissions')
        .select('submitted_at')
        .eq('payment_status', 'paid')
        .gte('submitted_at', sevenDaysAgo),
    ]);

    const totalApps = totalAppsRes.count || 0;
    const pendingApps = pendingAppsRes.count || 0;
    const acceptedApps = acceptedAppsRes.count || 0;
    const appsLast7d = appsLast7dRes.count || 0;
    const appsPrev7d = appsPrev7dRes.count || 0;
    const appsTrendPct =
      appsPrev7d > 0
        ? Math.round(((appsLast7d - appsPrev7d) / appsPrev7d) * 100)
        : appsLast7d > 0
        ? 100
        : 0;

    const totalInterns = totalInternsRes.count || 0;
    const activeInterns7d = activeInterns7dRes.count || 0;
    const pendingReviews = pendingSubsRes.count || 0;
    const approvedSubmissions = approvedSubsRes.count || 0;
    const paidSubmissionsCount = paidSubsRes.count || 0;

    const submissionRevenue = paidSubmissionsCount * 125;
    const placementRevenue = (placementPaidRes.data || []).reduce(
      (sum: number, row: { amount?: number | null }) => sum + (Number(row.amount) || 0),
      0
    );
    const totalRevenue = submissionRevenue + placementRevenue;

    // Build 7-day chart buckets
    const dayBuckets: { date: string; label: string; applications: number; revenue: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const iso = d.toISOString().split('T')[0];
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      dayBuckets.push({ date: iso, label, applications: 0, revenue: 0 });
    }

    for (const row of apps14dRowsRes.data || []) {
      const d = row.created_at ? String(row.created_at).split('T')[0] : '';
      const bucket = dayBuckets.find((b) => b.date === d);
      if (bucket) bucket.applications += 1;
    }

    for (const row of paidSubs14dRowsRes.data || []) {
      const d = row.submitted_at ? String(row.submitted_at).split('T')[0] : '';
      const bucket = dayBuckets.find((b) => b.date === d);
      if (bucket) bucket.revenue += 125;
    }

    const queryTimeMs = Math.round(performance.now() - start);

    return NextResponse.json(
      {
        success: true,
        queryTimeMs,
        updatedAt: now.toISOString(),
        kpis: {
          totalApps,
          pendingApps,
          acceptedApps,
          appsLast7d,
          appsTrendPct,
          totalInterns,
          activeInterns7d,
          pendingReviews,
          approvedSubmissions,
          totalRevenue,
          submissionRevenue,
          placementRevenue,
          totalMessages: messagesCountRes.count || 0,
          activeJobs: jobsCountRes.count || 0,
        },
        charts: {
          daily: dayBuckets,
        },
        recentApplications: recentAppsRes.data || [],
        recentActiveInterns: recentActiveInternsRes.data || [],
        recentMessages: recentMessagesRes.data || [],
        recentSubmissions: recentSubsRes.data || [],
      },
      {
        status: 200,
        headers: {
          'Server-Timing': `db;dur=${queryTimeMs}`,
          'Cache-Control': 'private, max-age=10, stale-while-revalidate=30',
        },
      }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to load admin stats';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
