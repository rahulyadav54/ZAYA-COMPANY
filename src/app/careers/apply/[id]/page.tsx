'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import ApplicationForm from '@/components/careers/ApplicationForm';

interface JobPost {
  id: string;
  title: string;
  type?: string;
  location?: string;
  category?: string;
  description?: string;
}

export default function CareerApplyPage() {
  const { id } = useParams();
  const router = useRouter();
  const jobId = decodeURIComponent(Array.isArray(id) ? id[0] : id || '').trim();

  const [job, setJob] = useState<JobPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!jobId) return;
    let mounted = true;

    const loadJob = async () => {
      const { data } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', jobId)
        .maybeSingle();

      if (mounted) {
        setJob(data || null);
        setIsLoading(false);
      }
    };
    void loadJob();
    return () => {
      mounted = false;
    };
  }, [jobId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-3 py-24">
        <Loader2 className="h-9 w-9 text-red-600 animate-spin" />
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          Loading position details...
        </p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-24 text-center space-y-4">
        <h1 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
          Position Not Found
        </h1>
        <p className="text-sm text-slate-500 max-w-md">
          This role may have closed or been removed. Browse all currently open internships below.
        </p>
        <Link href="/careers" className="btn-primary text-sm py-2.5 px-5">
          <ArrowLeft className="w-4 h-4" />
          Back to Careers
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen text-foreground">
      {/* Full-Width Role Header */}
      <section className="subpage-hero py-14 sm:py-18 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1.5 text-xs font-semibold font-heading text-slate-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Openings
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="hero-badge">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              {job.type || 'Internship'}
            </span>
            <span className="hero-badge">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              {job.location || '100% Remote (Work From Home)'}
            </span>
            <span className="hero-badge">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              1–2 Months Duration
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Apply for <span className="text-red-400">{job.title}</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-2xl">
            Upload your resume to auto-fill your application in seconds. Our engineering &amp; HR team reviews every submission within 24–48 hours.
          </p>
        </div>
      </section>

      {/* Two-Column Full-Page Application Layout */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Role Details & Trust Highlights */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-sm">
                <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Role Overview
                </h2>
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <ReactMarkdown
                    components={{
                      h1: ({ children }) => (
                        <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0 mb-3">
                          {children}
                        </h3>
                      ),
                      h2: ({ children }) => (
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-5 mb-2">
                          {children}
                        </h4>
                      ),
                      h3: ({ children }) => (
                        <h4 className="text-xs font-bold uppercase tracking-wide text-slate-900 dark:text-white mt-5 mb-2">
                          {children}
                        </h4>
                      ),
                      p: ({ children }) => (
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mb-3">
                          {children}
                        </p>
                      ),
                      ul: ({ children }) => (
                        <ul className="space-y-2 mb-4 list-none pl-0">{children}</ul>
                      ),
                      li: ({ children }) => (
                        <li className="flex gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-1" />
                          <span className="flex-1">{children}</span>
                        </li>
                      ),
                    }}
                  >
                    {job.description || 'Work remotely with the ZAYA CODE HUB team on real-world production software.'}
                  </ReactMarkdown>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold font-heading uppercase tracking-wider text-red-600 dark:text-red-400">
                  <ShieldCheck className="w-4 h-4" />
                  Why Intern at ZAYA CODE HUB
                </div>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    100% Remote-First flexible workflow
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    Real-world production tasks &amp; 1-on-1 mentorship
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    QR-verifiable completion certificate &amp; ID card
                  </li>
                </ul>
                <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-800">
                  Questions? Email{' '}
                  <a href="mailto:hr@zayacodehub.in" className="text-red-600 dark:text-red-400 font-semibold hover:underline">
                    hr@zayacodehub.in
                  </a>
                </p>
              </div>
            </aside>

            {/* Right Column: Full-Page Application Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 lg:p-10 shadow-lg">
                <div className="mb-6 pb-5 border-b border-slate-200 dark:border-slate-800">
                  <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                    Submit Your Application
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Position: <strong className="text-red-600 dark:text-red-400">{job.title}</strong>
                  </p>
                </div>

                <ApplicationForm
                  position={job.title}
                  onSuccess={() => router.push('/careers')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
