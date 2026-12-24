'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import {
  User, Mail, Calendar, CheckCircle2, Clock, AlertCircle,
  TrendingUp, FileText, ArrowLeft, RefreshCw,
} from 'lucide-react';
import Link from 'next/link';

export default function InternProfilePage() {
  const { id } = useParams();
  const targetId = decodeURIComponent(Array.isArray(id) ? id[0] : id || '').trim();

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['admin-intern-profile', targetId],
    enabled: Boolean(targetId),
    queryFn: async () => {
      const res = await fetch(`/api/admin/interns/${encodeURIComponent(targetId)}`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Intern not found');
      }
      return json as {
        intern: any;
        tasks: any[];
        submissions: any[];
        queryTimeMs?: number;
      };
    },
  });

  const intern = data?.intern || null;
  const tasks = data?.tasks || [];
  const submissions = data?.submissions || [];

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 animate-pulse">
        <div className="h-6 w-40 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-28 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6" />
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="h-24 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800" />
          <div className="h-24 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800" />
          <div className="h-24 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800" />
          <div className="h-24 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800" />
        </div>
        <div className="h-64 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800" />
      </div>
    );
  }

  if (isError || !intern) {
    return (
      <div className="max-w-md mx-auto text-center py-16 space-y-4">
        <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full w-fit mx-auto">
          <User className="h-8 w-8 text-slate-400" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            {isError ? 'Failed to Load Intern Profile' : 'Intern Not Found'}
          </h2>
          <p className="text-xs text-slate-500">
            {error instanceof Error ? error.message : 'No record matching this ID was found in profiles or applications.'}
          </p>
        </div>
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => void refetch()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
            Retry
          </button>
          <Link
            href="/admin/interns"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Interns
          </Link>
        </div>
      </div>
    );
  }

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  // Calculate average score
  const gradedSubs = submissions.filter(s => s.score !== null && s.score !== undefined);
  const avgScore = gradedSubs.length > 0 
    ? Math.round(gradedSubs.reduce((acc, curr) => acc + (curr.score || 0), 0) / gradedSubs.length) 
    : 0;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-20">
      <Link href="/admin/interns" className="inline-flex items-center text-sm font-black text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Interns
      </Link>

      {/* Header Profile Card */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 p-8 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6 shadow-xl">
        <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-black text-4xl shrink-0 shadow-lg shadow-blue-600/20">
          {intern.full_name?.charAt(0) || 'I'}
        </div>
        <div className="flex-1 text-center md:text-left space-y-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight italic flex items-center justify-center md:justify-start gap-3">
              {intern.full_name}
            </h1>
            <span className="px-4 py-1.5 bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-black rounded-full uppercase tracking-widest border border-green-500/20 w-fit mx-auto md:mx-0">
              Active Intern
            </span>
          </div>
          <p className="text-blue-600 font-black text-xs uppercase tracking-widest">{intern.position || 'Web Designer Intern'}</p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-bold text-slate-400 pt-2">
            <span className="flex items-center gap-1.5"><Mail className="h-4 w-4 text-blue-500" /> {intern.email}</span>
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-indigo-500" /> Joined: {new Date(intern.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg">
          <div className="flex items-center gap-3 text-blue-600 mb-2">
            <FileText className="h-5 w-5" />
            <span className="font-black text-xs uppercase tracking-widest text-slate-400">Total Tasks</span>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{totalTasks}</p>
        </div>
        <div className="p-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg">
          <div className="flex items-center gap-3 text-green-600 mb-2">
            <CheckCircle2 className="h-5 w-5" />
            <span className="font-black text-xs uppercase tracking-widest text-slate-400">Completion Rate</span>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{completionRate}%</p>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
            <div className="bg-green-500 h-full rounded-full transition-all" style={{ width: `${completionRate}%` }}></div>
          </div>
        </div>
        <div className="p-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg">
          <div className="flex items-center gap-3 text-orange-600 mb-2">
            <Clock className="h-5 w-5" />
            <span className="font-black text-xs uppercase tracking-widest text-slate-400">Pending Tasks</span>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{pendingTasks}</p>
        </div>
        <div className="p-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg">
          <div className="flex items-center gap-3 text-purple-600 mb-2">
            <TrendingUp className="h-5 w-5" />
            <span className="font-black text-xs uppercase tracking-widest text-slate-400">Avg Score</span>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{avgScore > 0 ? `${avgScore}/100` : 'N/A'}</p>
        </div>
      </div>

      {/* Assigned Tasks List */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl">
        <div className="p-7 px-8 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight italic">Task History</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {tasks.length === 0 ? (
            <div className="p-10 text-center text-slate-400 font-bold uppercase text-xs tracking-widest">No tasks assigned yet.</div>
          ) : (
            tasks.map(task => (
              <div key={task.id} className="p-6 px-8 flex items-center justify-between">
                <div>
                  <h4 className="font-black text-slate-900 dark:text-white uppercase text-sm tracking-tight">{task.title}</h4>
                  <p className="text-xs font-bold text-slate-400 mt-1">Assigned: {new Date(task.created_at).toLocaleDateString()}</p>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  task.status === 'completed' ? 'bg-green-500/10 text-green-600 border border-green-500/20' :
                  task.status === 'submitted' ? 'bg-blue-500/10 text-blue-600 border border-blue-500/20' :
                  'bg-orange-500/10 text-orange-600 border border-orange-500/20'
                }`}>
                  {task.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
