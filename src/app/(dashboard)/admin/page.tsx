'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  Users,
  FileText,
  Clock,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Mail,
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  MessageSquare,
  Briefcase,
  Activity,
} from 'lucide-react';

interface AdminStatsResponse {
  success: boolean;
  queryTimeMs: number;
  updatedAt: string;
  kpis: {
    totalApps: number;
    pendingApps: number;
    acceptedApps: number;
    appsLast7d: number;
    appsTrendPct: number;
    totalInterns: number;
    activeInterns7d: number;
    pendingReviews: number;
    approvedSubmissions: number;
    totalRevenue: number;
    submissionRevenue: number;
    placementRevenue: number;
    totalMessages: number;
    activeJobs: number;
  };
  charts: {
    daily: { date: string; label: string; applications: number; revenue: number }[];
  };
  recentApplications: {
    id: string;
    full_name: string | null;
    email: string;
    position: string;
    status: string;
    created_at?: string | null;
    applied_at?: string | null;
  }[];
  recentActiveInterns: {
    id: string;
    full_name: string | null;
    email: string;
    position: string | null;
    last_login: string;
    login_count: number | null;
  }[];
  recentMessages: {
    id: string;
    name: string;
    email: string;
    subject: string;
    created_at: string;
  }[];
  recentSubmissions: {
    id: string;
    cert_full_name: string | null;
    intern_email: string | null;
    task_title: string | null;
    review_status: string;
    payment_status: string;
    submitted_at: string;
  }[];
}

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 animate-pulse">
      <div className="h-3 w-24 bg-slate-200 dark:bg-slate-800 rounded mb-3" />
      <div className="h-7 w-16 bg-slate-200 dark:bg-slate-800 rounded mb-2" />
      <div className="h-3 w-28 bg-slate-100 dark:bg-slate-800/60 rounded" />
    </div>
  );
}

function WidgetError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50/60 dark:bg-red-950/20 p-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2.5 text-xs text-red-700 dark:text-red-300">
        <AlertCircle className="w-4 h-4 shrink-0" />
        <span>{message}</span>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-red-200 dark:border-red-800 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 transition-colors"
      >
        Retry
      </button>
    </div>
  );
}

export default function AdminDashboard() {
  const [isSendingEmails, setIsSendingEmails] = useState(false);
  const [showBulkMailConfirm, setShowBulkMailConfirm] = useState(false);
  const [mailBanner, setMailBanner] = useState<string | null>(null);

  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useQuery<AdminStatsResponse>({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const res = await fetch('/api/admin/stats');
      const json = (await res.json()) as AdminStatsResponse & { error?: string };
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to load dashboard stats');
      }
      return json;
    },
    refetchInterval: 30_000, // Live 30s background polling
  });

  const handleResendNotifications = async () => {
    setShowBulkMailConfirm(false);
    setIsSendingEmails(true);
    setMailBanner(null);
    try {
      const res = await fetch('/api/admin/tasks/resend-notifications', { method: 'POST' });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setMailBanner(`Error: ${json.error || 'Failed to send task notifications'}`);
      } else {
        setMailBanner(json.message || 'Task notification emails sent successfully.');
      }
    } catch (err: unknown) {
      setMailBanner(`Network error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setIsSendingEmails(false);
    }
  };

  const kpis = data?.kpis;
  const dailyChart = data?.charts?.daily || [];
  const maxApps = Math.max(1, ...dailyChart.map((d) => d.applications));
  const maxRev = Math.max(1, ...dailyChart.map((d) => d.revenue));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Compact SaaS Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Overview
          </h1>
          <div className="flex items-center gap-3 mt-1 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {data?.updatedAt
                ? `Last updated ${new Date(data.updatedAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}`
                : 'Syncing live metrics...'}
            </span>
            {typeof data?.queryTimeMs === 'number' && (
              <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[10px]">
                {data.queryTimeMs}ms
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => setShowBulkMailConfirm(true)}
            disabled={isSendingEmails}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-60"
          >
            <Mail className="w-3.5 h-3.5" />
            {isSendingEmails ? 'Sending...' : 'Notify Pending Tasks'}
          </button>

          <Link
            href="/admin/applications"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
          >
            Manage Applications
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {mailBanner && (
        <div className="rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 px-4 py-2.5 text-xs text-blue-700 dark:text-blue-300 flex items-center justify-between">
          <span>{mailBanner}</span>
          <button type="button" onClick={() => setMailBanner(null)} className="font-semibold hover:underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Error State with Retry */}
      {isError && (
        <WidgetError
          message={error instanceof Error ? error.message : 'Unable to fetch dashboard metrics.'}
          onRetry={() => void refetch()}
        />
      )}

      {/* Compact KPI Cards with Trend vs Last Period */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : kpis ? (
          <>
            <Link
              href="/admin/applications"
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Total Applications</span>
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {kpis.totalApps}
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 text-[11px] font-medium ${
                    kpis.appsTrendPct >= 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {kpis.appsTrendPct >= 0 ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {kpis.appsTrendPct >= 0 ? `+${kpis.appsTrendPct}%` : `${kpis.appsTrendPct}%`} 7d
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                {kpis.pendingApps} pending · {kpis.acceptedApps} accepted
              </p>
            </Link>

            <Link
              href="/admin/interns"
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Registered Interns</span>
                <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {kpis.totalInterns}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {kpis.activeInterns7d} active 7d
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">Remote program members</p>
            </Link>

            <Link
              href="/admin/submissions"
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Total Revenue</span>
                <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-semibold text-slate-900 dark:text-white">
                  ₹{kpis.totalRevenue.toLocaleString()}
                </span>
                <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  Verified
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                Certs ₹{kpis.submissionRevenue.toLocaleString()} · Prep ₹{kpis.placementRevenue.toLocaleString()}
              </p>
            </Link>

            <Link
              href="/admin/submissions"
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Pending Reviews</span>
                <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {kpis.pendingReviews}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {kpis.approvedSubmissions} approved
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">Submissions awaiting review</p>
            </Link>
          </>
        ) : null}
      </div>

      {/* Charts: Applications & Revenue (Last 7 Days) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Applications (7 Days)
              </h2>
              <p className="text-xs text-slate-500">Daily candidate intake</p>
            </div>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              {kpis ? `${kpis.appsLast7d} total` : '—'}
            </span>
          </div>
          {isLoading ? (
            <div className="h-36 bg-slate-100 dark:bg-slate-800/60 rounded-lg animate-pulse" />
          ) : (
            <div className="h-36 flex items-end gap-2 pt-4">
              {dailyChart.map((d) => {
                const heightPct = Math.max(8, Math.round((d.applications / maxApps) * 100));
                return (
                  <div key={d.date} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10px] font-medium text-slate-500">{d.applications}</span>
                    <div
                      className="w-full rounded-t-md bg-blue-600/85 hover:bg-blue-600 transition-all"
                      style={{ height: `${heightPct}%` }}
                      title={`${d.date}: ${d.applications} applications`}
                    />
                    <span className="text-[10px] text-slate-400">{d.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Revenue (7 Days)
              </h2>
              <p className="text-xs text-slate-500">Verified certificate payments</p>
            </div>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              ₹{dailyChart.reduce((s, d) => s + d.revenue, 0).toLocaleString()}
            </span>
          </div>
          {isLoading ? (
            <div className="h-36 bg-slate-100 dark:bg-slate-800/60 rounded-lg animate-pulse" />
          ) : (
            <div className="h-36 flex items-end gap-2 pt-4">
              {dailyChart.map((d) => {
                const heightPct = Math.max(8, Math.round((d.revenue / maxRev) * 100));
                return (
                  <div key={d.date} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10px] font-medium text-slate-500">
                      {d.revenue > 0 ? `₹${d.revenue}` : '0'}
                    </span>
                    <div
                      className="w-full rounded-t-md bg-slate-800 dark:bg-blue-500/80 hover:bg-blue-600 transition-all"
                      style={{ height: `${heightPct}%` }}
                      title={`${d.date}: ₹${d.revenue}`}
                    />
                    <span className="text-[10px] text-slate-400">{d.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Pending Actions + Recent Applications + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Pending Actions */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            Pending Actions
          </h2>
          {isLoading ? (
            <div className="space-y-2">
              <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
              <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
              <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
            </div>
          ) : kpis ? (
            <div className="space-y-2">
              <Link
                href="/admin/applications"
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
              >
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Review Pending Applications
                </span>
                <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-semibold">
                  {kpis.pendingApps}
                </span>
              </Link>
              <Link
                href="/admin/submissions"
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
              >
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Approve Project Submissions
                </span>
                <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-semibold">
                  {kpis.pendingReviews}
                </span>
              </Link>
              <Link
                href="/admin/messages"
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
              >
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                  Client &amp; Intern Inquiries
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                  {kpis.totalMessages}
                </span>
              </Link>
              <Link
                href="/admin/careers"
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
              >
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                  Active Open Roles
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                  {kpis.activeJobs}
                </span>
              </Link>
            </div>
          ) : null}
        </div>

        {/* Recent Applications */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Recent Applications
            </h2>
            <Link href="/admin/applications" className="text-xs font-medium text-blue-600 hover:underline">
              View all
            </Link>
          </div>
          {isLoading ? (
            <div className="space-y-2">
              <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
              <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
              <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
            </div>
          ) : (data?.recentApplications?.length || 0) === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No recent applications.</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {data!.recentApplications.slice(0, 5).map((app) => (
                <div key={app.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-900 dark:text-white truncate">
                      {app.full_name || app.email}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">{app.position}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold capitalize bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity (Intern Logins & Submissions) */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-blue-600" />
              Recent Activity
            </h2>
            <Link href="/admin/interns" className="text-xs font-medium text-blue-600 hover:underline">
              Interns
            </Link>
          </div>
          {isLoading ? (
            <div className="space-y-2">
              <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
              <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
              <div className="h-10 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
            </div>
          ) : (data?.recentActiveInterns?.length || 0) === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No recent login activity.</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {data!.recentActiveInterns.map((intern) => (
                <Link
                  key={intern.id}
                  href={`/admin/interns/${intern.id}`}
                  className="py-2.5 flex items-center justify-between gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded px-1 -mx-1 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-900 dark:text-white truncate">
                      {intern.full_name || intern.email}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {intern.position || 'Intern'} · {intern.login_count || 1} logins
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0">
                    {new Date(intern.last_login).toLocaleDateString()}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal Before Bulk Mail */}
      {showBulkMailConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowBulkMailConfirm(false)}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl z-10">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Send Task Notification Emails?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              This will send email reminders to all interns who currently have pending assigned tasks. Please confirm before proceeding.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowBulkMailConfirm(false)}
                className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleResendNotifications()}
                className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
              >
                Confirm &amp; Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
