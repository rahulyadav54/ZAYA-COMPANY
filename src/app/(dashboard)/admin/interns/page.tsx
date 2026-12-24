'use client';

import React, { useEffect, useState } from 'react';
import { useQuery, keepPreviousData, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabaseClient';
import { Search, Mail, Plus, Send, Trash2, Download, Edit2, ChevronLeft, ChevronRight, AlertCircle, X, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { exportToCsv } from '@/lib/csvExport';

export default function ManageInternsPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('created_at.desc');
  const [acceptedCandidates, setAcceptedCandidates] = useState<any[]>([]);
  
  // Modals state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedInternId, setSelectedInternId] = useState<string | null>(null);
  const [editingIntern, setEditingIntern] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Bulk task state
  const [taskTargetMode, setTaskTargetMode] = useState<'individual' | 'domain' | 'all'>('individual');
  const [selectedDomain, setSelectedDomain] = useState<string>('');

  // Custom Mail Modal state
  const [showCustomMailModal, setShowCustomMailModal] = useState(false);
  const [customMailTargetMode, setCustomMailTargetMode] = useState<'all' | 'domain' | 'single'>('all');
  const [customMailSelectedDomain, setCustomMailSelectedDomain] = useState<string>('');
  const [customMailSelectedIntern, setCustomMailSelectedIntern] = useState<any>(null);
  const [customMailSubject, setCustomMailSubject] = useState('');
  const [customMailMessage, setCustomMailMessage] = useState('');
  const [customMailCtaText, setCustomMailCtaText] = useState('Open Intern Dashboard');
  const [customMailCtaUrl, setCustomMailCtaUrl] = useState('https://www.zayacodehub.in/intern');
  const [isSendingCustomMail, setIsSendingCustomMail] = useState(false);
  
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [manualFullName, setManualFullName] = useState('');
  const [manualPosition, setManualPosition] = useState('');
  const [manualEmail, setManualEmail] = useState('');
  const [manualPassword, setManualPassword] = useState('ZayaIntern@2026');

  const generateOfficialEmail = (name: string) => {
    if (!name) return '';
    const clean = name.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '');
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'intern@zayacodehub.com';
    const base = parts.join('');
    
    let candidate = `${base}@zayacodehub.com`;
    const existingEmails = new Set(interns.map(i => (i.email || '').toLowerCase().trim()));

    if (existingEmails.has(candidate)) {
      let counter = 1;
      while (existingEmails.has(`${base}${counter}@zayacodehub.com`)) {
        counter++;
      }
      candidate = `${base}${counter}@zayacodehub.com`;
    }

    return candidate;
  };

  const {
    data: internsData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['admin-interns', page, search, sortBy],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: '20',
        search,
        sort: sortBy,
      });
      const res = await fetch(`/api/admin/interns?${params.toString()}`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to load interns');
      }
      return json as {
        interns: any[];
        pagination: { page: number; limit: number; total: number; totalPages: number };
      };
    },
    placeholderData: keepPreviousData,
  });

  const interns = internsData?.interns || [];
  const pagination = internsData?.pagination || { page: 1, limit: 20, total: 0, totalPages: 1 };

  const fetchInterns = async () => {
    await queryClient.invalidateQueries({ queryKey: ['admin-interns'] });
    await queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
  };

  const fetchAcceptedCandidates = async () => {
    const { data, error } = await supabase
      .from('applications')
      .select('id, full_name, email, position')
      .eq('status', 'accepted');
    
    if (!error && data) {
      setAcceptedCandidates(data);
    }
  };

  useEffect(() => {
    void fetchAcceptedCandidates();
  }, []);

  const downloadCSV = () => {
    if (interns.length === 0) return;
    const rows = interns.map((intern) => ({
      ID: intern.intern_id || intern.id,
      FullName: intern.full_name || 'N/A',
      Position: intern.position || 'Intern',
      Email: intern.email,
      JoinedDate: intern.joining_date || (intern.created_at ? new Date(intern.created_at).toLocaleDateString() : ''),
    }));
    exportToCsv(`zaya_interns_export_${new Date().toISOString().split('T')[0]}.csv`, rows);
  };

  const handleDeleteIntern = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to PERMANENTLY delete ${name}? This will remove all their tasks, submissions, and profile data.`)) return;

    const res = await fetch(`/api/admin/interns?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    const json = await res.json();

    if (!res.ok || !json.success) {
      alert(`Error deleting intern: ${json.error || 'Delete failed'}`);
    } else {
      await fetchInterns();
      alert('Intern deleted successfully.');
    }
  };

  const handleCreateIntern = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const fullName = formData.get('fullName') as string;
    const position = formData.get('position') as string;

    try {
      const res = await fetch('/api/admin/create-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, fullName, role: 'intern', position })
      });

      const data = await res.json();

      if (data.error) {
        alert(`Error creating intern: ${data.error}`);
      } else {
        alert('Intern account created successfully!');
        setShowCreateModal(false);
        fetchInterns();
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateIntern = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const fullName = formData.get('fullName') as string;
    const position = formData.get('position') as string;
    const email = formData.get('email') as string;

    const { error } = await supabase
      .from('profiles')
      .update({ 
        full_name: fullName, 
        position: position,
        email: email
      })
      .eq('id', editingIntern.id);

    if (error) {
      alert(`Error updating intern: ${error.message}`);
    } else {
      alert('Intern updated successfully!');
      setShowEditModal(false);
      fetchInterns();
    }
    setIsSubmitting(false);
  };

  const matchDomainHelper = (position: string, domainQuery: string): boolean => {
    if (!domainQuery || !domainQuery.trim()) return true;
    const posClean = (position || '').toLowerCase().trim();
    const queryClean = domainQuery.toLowerCase().trim();

    if (posClean.includes(queryClean) || queryClean.includes(posClean)) return true;

    const stopWords = new Set(['intern', 'internship', 'developer', 'engineer', 'junior', 'senior', 'role', 'position']);
    const queryTokens = queryClean.split(/[\s/\-_]+/).filter(t => t.length > 1);
    const posTokens = posClean.split(/[\s/\-_]+/).filter(t => t.length > 1);
    const significantQueryTokens = queryTokens.filter(t => !stopWords.has(t));
    const tokensToCheck = significantQueryTokens.length > 0 ? significantQueryTokens : queryTokens;

    for (const qToken of tokensToCheck) {
      for (const pToken of posTokens) {
        if (pToken.includes(qToken) || qToken.includes(pToken)) return true;
      }
    }

    return false;
  };

  const uniqueDomains = Array.from(
    new Set(
      interns
        .map(i => i.position)
        .filter((pos): pos is string => Boolean(pos && pos.trim()))
        .map(pos => pos.trim())
    )
  );

  const getMatchingInternCount = () => {
    if (taskTargetMode === 'individual') {
      return selectedInternId ? 1 : (interns.length > 0 ? 1 : 0);
    }
    if (taskTargetMode === 'all') {
      return interns.length;
    }
    if (taskTargetMode === 'domain') {
      if (!selectedDomain) return interns.length;
      const count = interns.filter(i => matchDomainHelper(i.position || '', selectedDomain)).length;
      return count > 0 ? count : interns.length;
    }
    return interns.length;
  };

  const [isSendingEmails, setIsSendingEmails] = useState(false);

  const handleResendNotifications = async () => {
    if (!confirm('Are you sure you want to send task assignment emails to all interns with pending tasks?')) return;
    
    setIsSendingEmails(true);
    try {
      const res = await fetch('/api/admin/tasks/resend-notifications', {
        method: 'POST'
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        alert(`Error sending emails: ${json.error || 'Failed to send'}`);
      } else {
        alert(json.message || `Task notification emails sent successfully!`);
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setIsSendingEmails(false);
    }
  };

  const handleSendTask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const priority = formData.get('priority') as string;
    const deadline = formData.get('deadline') as string;

    // Resolve target interns on the client side (the frontend already has the full list)
    let resolvedInterns: any[] = [];

    if (taskTargetMode === 'individual') {
      const found = interns.find(i => 
        String(i.id) === String(selectedInternId) || 
        (i.email && String(i.email).toLowerCase() === String(selectedInternId).toLowerCase())
      );
      if (found) {
        resolvedInterns = [found];
      } else if (interns.length > 0) {
        resolvedInterns = [interns[0]];
      }
    } else if (taskTargetMode === 'domain') {
      if (selectedDomain) {
        const domainLower = selectedDomain.toLowerCase().trim();
        resolvedInterns = interns.filter(i => {
          const pos = (i.position || '').toLowerCase().trim();
          return pos.includes(domainLower) || domainLower.includes(pos);
        });
      }
      // Fallback: if domain filter matched nothing, send to all
      if (resolvedInterns.length === 0) {
        resolvedInterns = [...interns];
      }
    } else {
      // 'all' mode
      resolvedInterns = [...interns];
    }

    if (resolvedInterns.length === 0) {
      alert('No interns available to assign the task to.');
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/admin/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetInterns: resolvedInterns.map(i => ({
            id: i.id,
            full_name: i.full_name,
            email: i.email,
            personal_email: i.personal_email,
            position: i.position,
            joining_date: i.joining_date,
            intern_id: i.intern_id
          })),
          title,
          description,
          priority,
          deadline
        })
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        alert(`Error assigning task: ${json.error || 'Failed to assign task'}`);
      } else {
        alert(json.message || `Task successfully assigned!`);
        setShowTaskModal(false);
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendCustomMail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMailSubject.trim() || !customMailMessage.trim()) {
      alert('Please provide both subject and message body.');
      return;
    }

    setIsSendingCustomMail(true);
    try {
      const res = await fetch('/api/admin/send-custom-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetMode: customMailTargetMode,
          targetDomain: customMailSelectedDomain,
          targetIntern: customMailSelectedIntern,
          subject: customMailSubject,
          message: customMailMessage,
          ctaText: customMailCtaText,
          ctaUrl: customMailCtaUrl,
        })
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        alert(`Error sending custom email: ${json.error || 'Failed to send'}`);
      } else {
        alert(json.message || 'Custom email successfully sent!');
        setShowCustomMailModal(false);
        setCustomMailSubject('');
        setCustomMailMessage('');
        setCustomMailCtaText('Open Intern Dashboard');
        setCustomMailCtaUrl('https://www.zayacodehub.in/intern');
      }
    } catch (err: any) {
      alert(`Network error: ${err.message}`);
    } finally {
      setIsSendingCustomMail(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Compact SaaS Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Manage Interns</h1>
          <p className="text-xs text-slate-500 mt-0.5">{pagination.total} registered remote interns</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input 
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search interns..." 
              className="pl-9 pr-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:border-blue-600 w-48 sm:w-56 text-foreground"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-foreground"
          >
            <option value="created_at.desc">Newest First</option>
            <option value="full_name.asc">Name A–Z</option>
            <option value="last_login.desc">Recently Active</option>
          </select>
          <button 
            onClick={downloadCSV}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium text-xs"
          >
            <Download className="h-3.5 w-3.5" /> CSV
          </button>
          <button 
            onClick={() => {
              setCustomMailTargetMode('all');
              setCustomMailSelectedIntern(null);
              setShowCustomMailModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium text-xs"
          >
            <Mail className="h-3.5 w-3.5" /> Custom Mail
          </button>
          <button 
            onClick={handleResendNotifications}
            disabled={isSendingEmails}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium text-xs disabled:opacity-50"
          >
            <Mail className="h-3.5 w-3.5" /> {isSendingEmails ? 'Sending...' : 'Notify Pending'}
          </button>
          <button 
            onClick={() => {
              setTaskTargetMode('domain');
              setSelectedInternId(null);
              if (uniqueDomains.length > 0) setSelectedDomain(uniqueDomains[0]);
              setShowTaskModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-medium text-xs"
          >
            <Send className="h-3.5 w-3.5" /> Bulk Task
          </button>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-xs"
          >
            <Plus className="h-3.5 w-3.5" /> Add Intern
          </button>
        </div>
      </div>

      {isError && (
        <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 px-4 py-3 flex items-center justify-between text-xs text-red-700 dark:text-red-300">
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Failed to load interns.
          </span>
          <button type="button" onClick={() => void refetch()} className="font-semibold underline">
            Retry
          </button>
        </div>
      )}

      {/* Clean SaaS Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/50 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <th className="px-4 py-3">Intern</th>
                <th className="px-4 py-3">Domain / Role</th>
                <th className="px-4 py-3">Last Seen</th>
                <th className="px-4 py-3">Visits</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan={5} className="px-4 py-3">
                      <div className="h-8 bg-slate-100 dark:bg-slate-800 rounded" />
                    </td>
                  </tr>
                ))
              ) : interns.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-xs text-slate-500">
                    No active interns found.
                  </td>
                </tr>
              ) : (
                interns.map((intern) => (
                  <tr key={intern.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xs font-semibold shrink-0">
                          {(intern.full_name || intern.email || 'I').charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                            {intern.full_name || 'Unknown User'}
                          </div>
                          <div className="text-xs text-slate-500 truncate">{intern.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium">
                        {intern.position || 'Intern'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {intern.last_login
                        ? new Date(intern.last_login).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })
                        : 'Never'}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-semibold">
                        {intern.login_count || 0}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/admin/interns/${encodeURIComponent(intern.id || intern.intern_id || intern.email)}`}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          Profile
                        </Link>
                        <button
                          onClick={() => {
                            setSelectedInternId(intern.id);
                            setTaskTargetMode('individual');
                            setShowTaskModal(true);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-900/40"
                        >
                          Task
                        </button>
                        <button
                          onClick={() => {
                            setCustomMailTargetMode('single');
                            setCustomMailSelectedIntern(intern);
                            setShowCustomMailModal(true);
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                          title="Send Custom Email"
                        >
                          <Mail className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setEditingIntern(intern);
                            setShowEditModal(true);
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                          title="Edit Profile"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteIntern(intern.id, intern.full_name)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                          title="Delete Intern Permanently"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Server-side Pagination */}
        <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>
            Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Create Intern Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-800 my-auto">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/50">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">Create Intern Account</h2>
              <button 
                onClick={() => {
                  setShowCreateModal(false);
                  setSelectedCandidate(null);
                  setManualFullName('');
                }} 
                className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <form onSubmit={handleCreateIntern} className="p-8 space-y-6">
              {/* Candidate Selector */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Choose Accepted Candidate</label>
                <select 
                  onChange={(e) => {
                    const id = e.target.value;
                    if (id === 'manual') {
                      setSelectedCandidate(null);
                      setManualFullName('');
                      setManualPosition('');
                      setManualEmail('');
                      setManualPassword('ZayaIntern@2026');
                    } else {
                      const cand = acceptedCandidates.find(c => c.id.toString() === id);
                      setSelectedCandidate(cand);
                      if (cand) {
                        setManualFullName(cand.full_name);
                        setManualPosition(cand.position || '');
                        setManualEmail(generateOfficialEmail(cand.full_name));
                        setManualPassword('ZayaIntern@2026');
                      }
                    }
                  }}
                  className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground font-bold focus:border-blue-600 outline-none transition-all"
                >
                  <option value="manual">-- Manual Entry --</option>
                  {acceptedCandidates.map(cand => (
                    <option key={cand.id} value={cand.id}>{cand.full_name}</option>
                  ))}
                </select>
              </div>

              <div className="h-px bg-slate-100 dark:bg-slate-800 w-full" />

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                <input 
                  required 
                  name="fullName" 
                  type="text" 
                  value={selectedCandidate ? selectedCandidate.full_name : manualFullName}
                  onChange={(e) => {
                    setManualFullName(e.target.value);
                    if (!selectedCandidate) {
                      setManualEmail(generateOfficialEmail(e.target.value));
                    }
                  }}
                  readOnly={!!selectedCandidate}
                  className={`w-full px-5 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground font-bold focus:border-blue-600 outline-none transition-all ${selectedCandidate ? 'opacity-70 cursor-not-allowed' : ''}`} 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Position / Role</label>
                <input 
                  required 
                  name="position" 
                  type="text" 
                  placeholder="e.g. Android Developer"
                  value={selectedCandidate ? selectedCandidate.position : manualPosition}
                  onChange={(e) => !selectedCandidate && setManualPosition(e.target.value)}
                  readOnly={!!selectedCandidate}
                  className={`w-full px-5 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground font-bold focus:border-blue-600 outline-none transition-all ${selectedCandidate ? 'opacity-70 cursor-not-allowed' : ''}`} 
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Official Company Email</label>
                  <span className="text-[10px] font-bold text-blue-600">@zayacodehub.com Domain</span>
                </div>
                <input 
                  required 
                  name="email" 
                  type="email" 
                  value={manualEmail}
                  onChange={(e) => setManualEmail(e.target.value)}
                  placeholder="internname@zayacodehub.com" 
                  className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground font-bold focus:border-blue-600 outline-none transition-all" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assigned Password</label>
                <input 
                  required 
                  name="password" 
                  type="text" 
                  value={manualPassword}
                  onChange={(e) => setManualPassword(e.target.value)}
                  placeholder="Minimum 6 characters" 
                  minLength={6} 
                  className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground font-bold focus:border-blue-600 outline-none transition-all" 
                />
              </div>
              
              <div className="pt-2">
                <button 
                  disabled={isSubmitting} 
                  type="submit" 
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95 disabled:bg-blue-400"
                >
                  {isSubmitting ? 'Creating Account...' : 'Create Intern Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Intern Modal */}
      {showEditModal && editingIntern && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/50">
              <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">Edit Intern Profile</h2>
              <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full">
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <form onSubmit={handleUpdateIntern} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                <input required name="fullName" type="text" defaultValue={editingIntern.full_name} className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground font-bold focus:border-blue-600 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Internship Position</label>
                <input required name="position" type="text" defaultValue={editingIntern.position || ''} placeholder="e.g. Android Developer Intern" className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground font-bold focus:border-blue-600 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                <input required name="email" type="email" defaultValue={editingIntern.email} className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground font-bold focus:border-blue-600 outline-none transition-all" />
              </div>
              <div className="pt-2">
                <button disabled={isSubmitting} type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                  {isSubmitting ? 'Saving Changes...' : 'Update Intern Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showTaskModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl w-full max-w-lg overflow-hidden border border-slate-200 dark:border-slate-800 my-auto">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/50">
              <div>
                <h2 className="text-xl font-bold text-foreground">Assign Task / Project</h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Assign tasks to single or domain-matched interns
                </p>
              </div>
              <button onClick={() => setShowTaskModal(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSendTask} className="p-6 space-y-5">
              {/* Target Mode Selector Tabs */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assign Target</label>
                <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setTaskTargetMode('individual')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${taskTargetMode === 'individual' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-foreground'}`}
                  >
                    👤 Individual
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTaskTargetMode('domain');
                      if (!selectedDomain && uniqueDomains.length > 0) setSelectedDomain(uniqueDomains[0]);
                    }}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${taskTargetMode === 'domain' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-foreground'}`}
                  >
                    🎯 By Domain
                  </button>
                  <button
                    type="button"
                    onClick={() => setTaskTargetMode('all')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${taskTargetMode === 'all' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-foreground'}`}
                  >
                    👥 All Interns
                  </button>
                </div>
              </div>

              {/* Target Value Dropdowns based on Mode */}
              {taskTargetMode === 'individual' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-foreground">Select Intern</label>
                  <select 
                    value={selectedInternId || ''} 
                    onChange={(e) => setSelectedInternId(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground font-semibold outline-none focus:ring-2 focus:ring-blue-600/50"
                  >
                    <option value="">-- Choose Intern --</option>
                    {interns.map(i => (
                      <option key={i.id} value={i.id}>
                        {i.full_name} ({i.position || 'Intern'}) - {i.email}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {taskTargetMode === 'domain' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-foreground">Select Domain / Role</label>
                  <div className="space-y-2">
                    <select 
                      value={selectedDomain} 
                      onChange={(e) => setSelectedDomain(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground font-semibold outline-none focus:ring-2 focus:ring-blue-600/50"
                    >
                      <option value="">-- Select Domain --</option>
                      {uniqueDomains.map(dom => (
                        <option key={dom} value={dom}>
                          {dom} ({interns.filter(i => (i.position || '').toLowerCase().includes(dom.toLowerCase())).length} interns)
                        </option>
                      ))}
                      <option value="Web">Full Stack / Web Development</option>
                      <option value="Android">Android Development</option>
                      <option value="Python">Python Development</option>
                      <option value="UI">UI / UX Design</option>
                      <option value="Graphic">Graphic Design</option>
                      <option value="Marketing">Digital Marketing</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Or type custom domain keyword (e.g. Data Science)"
                      value={selectedDomain}
                      onChange={(e) => setSelectedDomain(e.target.value)}
                      className="w-full px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground"
                    />
                  </div>
                </div>
              )}

              {/* Target Summary Banner */}
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-between">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Target Recipients</span>
                <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-black">
                  {getMatchingInternCount()} Intern(s)
                </span>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Task Title</label>
                <input required name="title" type="text" placeholder="e.g. Build Payment Gateway Module" className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Priority</label>
                  <select required name="priority" className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Deadline</label>
                  <input required name="deadline" type="date" className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">Description / Details (Markdown Supported)</label>
                <textarea required name="description" rows={4} placeholder="Describe the task details, requirements, and links..." className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground resize-none"></textarea>
              </div>

              <button disabled={isSubmitting || getMatchingInternCount() === 0} type="submit" className="w-full py-3 bg-blue-600 disabled:bg-slate-400 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors mt-4">
                {isSubmitting ? 'Sending Task...' : `Send Task to ${getMatchingInternCount()} Intern(s)`}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Custom Mail Modal */}
      {showCustomMailModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl w-full max-w-xl overflow-hidden border border-slate-200 dark:border-slate-800 my-auto">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/50">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-emerald-500/10 text-emerald-600 rounded-2xl">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">Send Custom Email</h2>
                  <p className="text-xs text-slate-400 font-medium">Broadcast announcements, updates or direct messages</p>
                </div>
              </div>
              <button 
                onClick={() => setShowCustomMailModal(false)} 
                className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSendCustomMail} className="p-8 space-y-5">
              {/* Target Selection */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Recipients</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCustomMailTargetMode('all');
                      setCustomMailSelectedIntern(null);
                    }}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
                      customMailTargetMode === 'all'
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    All Interns ({interns.length})
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCustomMailTargetMode('domain');
                      if (uniqueDomains.length > 0) setCustomMailSelectedDomain(uniqueDomains[0]);
                    }}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
                      customMailTargetMode === 'domain'
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    By Domain
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCustomMailTargetMode('single');
                      if (interns.length > 0) setCustomMailSelectedIntern(interns[0]);
                    }}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
                      customMailTargetMode === 'single'
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Single Intern
                  </button>
                </div>
              </div>

              {/* Domain Selector */}
              {customMailTargetMode === 'domain' && (
                <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Domain / Track</label>
                  <select
                    value={customMailSelectedDomain}
                    onChange={(e) => setCustomMailSelectedDomain(e.target.value)}
                    className="w-full px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-foreground font-bold outline-none"
                  >
                    {uniqueDomains.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Single Intern Selector */}
              {customMailTargetMode === 'single' && (
                <div className="space-y-2 p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Intern</label>
                  <select
                    value={customMailSelectedIntern?.id || (interns[0]?.id || '')}
                    onChange={(e) => {
                      const found = interns.find(i => i.id === e.target.value);
                      if (found) setCustomMailSelectedIntern(found);
                    }}
                    className="w-full px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-foreground font-bold outline-none"
                  >
                    {interns.map(i => (
                      <option key={i.id} value={i.id}>{i.full_name || i.email} ({i.position || 'Intern'})</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">Subject Line</label>
                <input 
                  required 
                  type="text" 
                  placeholder="e.g. Important Announcement: Live Q&A Session Tomorrow" 
                  value={customMailSubject}
                  onChange={(e) => setCustomMailSubject(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground text-sm font-medium focus:ring-2 focus:ring-emerald-500/50 outline-none" 
                />
              </div>

              {/* Message Body */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">Message Body (Paragraphs will be automatically formatted)</label>
                <textarea 
                  required 
                  rows={5} 
                  placeholder="Type your announcement, instructions, meeting link or custom message here..." 
                  value={customMailMessage}
                  onChange={(e) => setCustomMailMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground text-sm font-medium focus:ring-2 focus:ring-emerald-500/50 outline-none resize-none"
                />
              </div>

              {/* Optional Call to Action Button */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Button Text (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Join Google Meet / View Portal" 
                    value={customMailCtaText}
                    onChange={(e) => setCustomMailCtaText(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Button URL (Optional)</label>
                  <input 
                    type="url" 
                    placeholder="https://..." 
                    value={customMailCtaUrl}
                    onChange={(e) => setCustomMailCtaUrl(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-foreground"
                  />
                </div>
              </div>

              {/* Submit */}
              <button 
                disabled={isSendingCustomMail} 
                type="submit" 
                className="w-full py-3.5 bg-emerald-600 disabled:bg-slate-400 text-white rounded-2xl font-black hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 mt-4"
              >
                {isSendingCustomMail ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Dispatching Custom Emails...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    <span>Send Custom Email</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

