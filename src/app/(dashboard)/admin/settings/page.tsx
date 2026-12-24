'use client';

import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Save,
  Shield,
  History,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Download,
} from 'lucide-react';
import { exportToCsv } from '@/lib/csvExport';

interface AuditLogItem {
  id: string;
  actor_email: string;
  actor_role: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details: Record<string, unknown>;
  created_at: string;
}

interface GeneralSettings {
  companyName: string;
  supportEmail: string;
  hrEmail: string;
  notifyOnApplication: boolean;
  weeklyDigest: boolean;
  remoteFirstNotice: boolean;
}

const DEFAULT_SETTINGS: GeneralSettings = {
  companyName: 'ZAYA CODE HUB',
  supportEmail: 'zayacodehub@gmail.com',
  hrEmail: 'hr@zayacodehub.in',
  notifyOnApplication: true,
  weeklyDigest: true,
  remoteFirstNotice: true,
};

export default function AdminSettingsPage() {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<Partial<GeneralSettings>>({});
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const settingsQuery = useQuery({
    queryKey: ['admin-settings'],
    queryFn: async () => {
      const res = await fetch('/api/admin/settings');
      const json = (await res.json()) as {
        success: boolean;
        settings?: { general?: Partial<GeneralSettings> };
      };
      return json;
    },
  });

  const form: GeneralSettings = {
    ...DEFAULT_SETTINGS,
    ...(settingsQuery.data?.settings?.general || {}),
    ...draft,
  };
  const setForm = (next: GeneralSettings) => setDraft(next);

  const auditQuery = useQuery({
    queryKey: ['admin-audit-logs'],
    queryFn: async () => {
      const res = await fetch('/api/admin/audit-logs?limit=40');
      const json = (await res.json()) as {
        success: boolean;
        logs: AuditLogItem[];
        tableMissing?: boolean;
      };
      return json;
    },
  });
  const auditLogs = auditQuery.data?.logs || [];
  const isAuditTableMissing = Boolean(auditQuery.data?.tableMissing);

  const saveMutation = useMutation({
    mutationFn: async (payload: GeneralSettings) => {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'general', value: payload }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to save settings');
      }
      return json;
    },
    onSuccess: () => {
      setSaveMessage('Settings saved and logged to audit trail.');
      void queryClient.invalidateQueries({ queryKey: ['admin-settings'] });
      void queryClient.invalidateQueries({ queryKey: ['admin-audit-logs'] });
    },
    onError: (err: unknown) => {
      setSaveMessage(err instanceof Error ? err.message : 'Save failed');
    },
  });

  const roles = [
    {
      role: 'Super Admin',
      key: 'super_admin',
      perms: 'Full CRUD, User & Role Management, Bulk Delete, Settings, Bulk Email',
    },
    {
      role: 'Manager',
      key: 'manager',
      perms: 'Create & Edit Applications, Interns, Tasks, Careers, Magazine, Placements',
    },
    {
      role: 'Reviewer',
      key: 'reviewer',
      perms: 'View Dashboard, Review & Approve/Reject Applications & Submissions',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
            Settings &amp; Audit Log
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure system preferences, review RBAC roles, and inspect recent admin activity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => saveMutation.mutate(form)}
          disabled={saveMutation.isPending}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors disabled:opacity-60"
        >
          <Save className="h-3.5 w-3.5" />
          {saveMutation.isPending ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {saveMessage && (
        <div className="rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 px-4 py-2.5 text-xs text-blue-700 dark:text-blue-300 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {saveMessage}
          </span>
          <button type="button" onClick={() => setSaveMessage(null)} className="font-semibold hover:underline">
            Dismiss
          </button>
        </div>
      )}

      {/* General Configuration + Notifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            General Configuration
          </h2>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Company Name
              </label>
              <input
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Support Email
              </label>
              <input
                type="email"
                value={form.supportEmail}
                onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                HR &amp; Careers Email
              </label>
              <input
                type="email"
                value={form.hrEmail}
                onChange={(e) => setForm({ ...form, hrEmail: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-600" />
            Server-Enforced Roles (RBAC)
          </h2>
          <div className="space-y-2.5">
            {roles.map((r) => (
              <div
                key={r.key}
                className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900 dark:text-white">
                    {r.role}
                  </span>
                  <code className="text-[10px] px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                    {r.key}
                  </code>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">{r.perms}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Audit Log Viewer */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-blue-600" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Admin Audit Log
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                exportToCsv('zaya-audit-logs.csv', auditLogs as unknown as Record<string, unknown>[])
              }
              disabled={auditLogs.length === 0}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => void auditQuery.refetch()}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              title="Refresh audit logs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${auditQuery.isFetching ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {auditQuery.isLoading ? (
          <div className="p-5 space-y-2">
            <div className="h-9 bg-slate-100 dark:bg-slate-800 rounded animate-pulse" />
            <div className="h-9 bg-slate-100 dark:bg-slate-800 rounded animate-pulse" />
            <div className="h-9 bg-slate-100 dark:bg-slate-800 rounded animate-pulse" />
          </div>
        ) : auditQuery.isError ? (
          <div className="p-6 text-center text-xs text-red-600 flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Failed to load audit logs.
          </div>
        ) : isAuditTableMissing ? (
          <div className="p-6 text-center text-xs text-amber-700 dark:text-amber-300 bg-amber-50/60 dark:bg-amber-950/20">
            Audit log &amp; settings tables are not yet initialized in Supabase. Run{' '}
            <code className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/40 font-mono">
              migration_admin_performance_rbac.sql
            </code>{' '}
            in your Supabase SQL Editor to enable persistent settings, RBAC roles, and audit logging.
          </div>
        ) : auditLogs.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            No audit events recorded yet. Actions like creating, updating, or deleting records will appear here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-950/60 text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Actor</th>
                  <th className="px-4 py-2.5 font-semibold">Role</th>
                  <th className="px-4 py-2.5 font-semibold">Action</th>
                  <th className="px-4 py-2.5 font-semibold">Entity</th>
                  <th className="px-4 py-2.5 font-semibold">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                      {log.actor_email || 'system'}
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-[10px] font-semibold">
                        {log.actor_role}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 capitalize text-slate-700 dark:text-slate-300">
                      {log.action.replace('_', ' ')}
                    </td>
                    <td className="px-4 py-2.5 text-slate-500">
                      {log.entity_type} {log.entity_id ? `(${log.entity_id.slice(0, 8)})` : ''}
                    </td>
                    <td className="px-4 py-2.5 text-slate-400">
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
