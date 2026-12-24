import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { SUPABASE_PROJECT_URL, SUPABASE_PUBLIC_ANON_KEY } from '@/lib/supabaseConfig';

export type AdminRole = 'super_admin' | 'manager' | 'reviewer';

const ROLE_WEIGHT: Record<AdminRole, number> = {
  reviewer: 1,
  manager: 2,
  super_admin: 3,
};

export function getAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || SUPABASE_PROJECT_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    SUPABASE_PUBLIC_ANON_KEY;

  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

export async function verifyAdminRequest(
  request?: Request,
  requiredRole: AdminRole = 'reviewer'
): Promise<{
  authorized: boolean;
  actorId: string | null;
  actorEmail: string | null;
  adminRole: AdminRole;
  error?: string;
}> {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || SUPABASE_PROJECT_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || SUPABASE_PUBLIC_ANON_KEY;
    const adminDb = getAdminSupabase();

    let userEmail: string | null = null;
    let userId: string | null = null;

    // 1. Check Authorization Bearer header if provided
    const authHeader = request?.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.slice(7).trim();
      const { data } = await adminDb.auth.getUser(token);
      if (data?.user) {
        userId = data.user.id;
        userEmail = data.user.email ?? null;
      }
    }

    // 2. Fallback to SSR cookies
    if (!userId) {
      const cookieStore = await cookies();
      const ssrClient = createServerClient(url, anonKey, {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll() {},
        },
      });
      const { data } = await ssrClient.auth.getUser();
      if (data?.user) {
        userId = data.user.id;
        userEmail = data.user.email ?? null;
      }
    }

    if (!userId) {
      return {
        authorized: false,
        actorId: null,
        actorEmail: null,
        adminRole: 'reviewer',
        error: 'Authentication required',
      };
    }

    const { data: profile } = await adminDb
      .from('profiles')
      .select('role, admin_role, email')
      .eq('id', userId)
      .maybeSingle();

    const email = (profile?.email || userEmail || '').toLowerCase().trim();
    const isAdmin =
      profile?.role === 'admin' ||
      email === 'zayacodehub@gmail.com' ||
      email.includes('admin');

    if (!isAdmin) {
      return {
        authorized: false,
        actorId: userId,
        actorEmail: email,
        adminRole: 'reviewer',
        error: 'Forbidden: Admin access required',
      };
    }

    const rawAdminRole = (profile?.admin_role || 'super_admin') as AdminRole;
    const adminRole: AdminRole =
      rawAdminRole in ROLE_WEIGHT ? rawAdminRole : 'super_admin';

    if (ROLE_WEIGHT[adminRole] < ROLE_WEIGHT[requiredRole]) {
      return {
        authorized: false,
        actorId: userId,
        actorEmail: email,
        adminRole,
        error: `Insufficient permissions: requires ${requiredRole}`,
      };
    }

    return {
      authorized: true,
      actorId: userId,
      actorEmail: email,
      adminRole,
    };
  } catch (err) {
    console.warn('verifyAdminRequest fallback:', err);
    return {
      authorized: false,
      actorId: null,
      actorEmail: null,
      adminRole: 'reviewer',
      error: 'Auth verification failed',
    };
  }
}

export async function logAdminAudit(params: {
  actorId?: string | null;
  actorEmail?: string | null;
  actorRole?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  details?: Record<string, unknown>;
}) {
  try {
    const db = getAdminSupabase();
    await db.from('admin_audit_logs').insert([
      {
        actor_id: params.actorId || null,
        actor_email: params.actorEmail || 'system',
        actor_role: params.actorRole || 'super_admin',
        action: params.action,
        entity_type: params.entityType,
        entity_id: params.entityId || null,
        details: params.details || {},
      },
    ]);
  } catch {
    // Non-blocking audit log (safe if migration table not created yet)
  }
}
