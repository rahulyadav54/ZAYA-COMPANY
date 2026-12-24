-- ZAYA CODE HUB Admin Performance, RBAC & Audit Log Migration
-- Safe and idempotent even on older Supabase schemas

-- 0. Ensure required columns exist before indexing
ALTER TABLE IF EXISTS public.profiles
  ADD COLUMN IF NOT EXISTS last_login TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS login_count INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS position TEXT,
  ADD COLUMN IF NOT EXISTS admin_role TEXT DEFAULT 'super_admin',
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

ALTER TABLE IF EXISTS public.applications
  ADD COLUMN IF NOT EXISTS applied_at TIMESTAMPTZ DEFAULT now(),
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

ALTER TABLE IF EXISTS public.tasks
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

ALTER TABLE IF EXISTS public.submissions
  ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMPTZ DEFAULT now(),
  ADD COLUMN IF NOT EXISTS review_status TEXT DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'unpaid';

ALTER TABLE IF EXISTS public.contact_messages
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

ALTER TABLE IF EXISTS public.intern_messages
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

ALTER TABLE IF EXISTS public.jobs
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

ALTER TABLE IF EXISTS public.posts
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

ALTER TABLE IF EXISTS public.exams
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

ALTER TABLE IF EXISTS public.placement_purchases
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

-- 1. Performance Indexes on Filtered & Sorted Columns
CREATE INDEX IF NOT EXISTS idx_applications_status_created ON public.applications(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_applied_at ON public.applications(applied_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_email ON public.applications(email);

CREATE INDEX IF NOT EXISTS idx_profiles_role_last_login ON public.profiles(role, last_login DESC);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_created_at ON public.profiles(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_tasks_intern_id ON public.tasks(intern_id);
CREATE INDEX IF NOT EXISTS idx_tasks_intern_email ON public.tasks(intern_email);
CREATE INDEX IF NOT EXISTS idx_tasks_status_created ON public.tasks(status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_submissions_review_submitted ON public.submissions(review_status, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_payment_status ON public.submissions(payment_status);
CREATE INDEX IF NOT EXISTS idx_submissions_intern_id ON public.submissions(intern_id);
CREATE INDEX IF NOT EXISTS idx_submissions_task_id ON public.submissions(task_id);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created ON public.contact_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_intern_messages_intern_created ON public.intern_messages(intern_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_jobs_active_created ON public.jobs(is_active, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_created ON public.posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_exams_created ON public.exams(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_placement_purchases_status_created ON public.placement_purchases(status, created_at DESC);

-- 2. Admin Audit Log Table
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  actor_id TEXT,
  actor_email TEXT,
  actor_role TEXT DEFAULT 'super_admin',
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  details JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_created ON public.admin_audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_entity ON public.admin_audit_logs(entity_type, created_at DESC);

-- 3. System Settings Table
CREATE TABLE IF NOT EXISTS public.site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_by TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);
