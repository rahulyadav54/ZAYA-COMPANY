'use client';

import React, { useState } from 'react';
import { Loader2, Send, CheckCircle2, Upload, Sparkles, FileText } from 'lucide-react';

interface ApplicationFormProps {
  position: string;
  onSuccess: () => void;
}

export default function ApplicationForm({ position, onSuccess }: ApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [autoFillSummary, setAutoFillSummary] = useState<string | null>(null);
  const [showPasteParser, setShowPasteParser] = useState(false);
  const [pastedResumeText, setPastedResumeText] = useState('');

  // Controlled form state for instant resume auto-fill
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [isEnrolled, setIsEnrolled] = useState('');
  const [major, setMajor] = useState('');
  const [experience, setExperience] = useState('');
  const [tools, setTools] = useState('');
  const [confidence, setConfidence] = useState('');
  const [portfolio, setPortfolio] = useState('');

  const applyParsedFields = (parsed: Record<string, string>) => {
    let filledCount = 0;
    if (parsed.fullName) {
      setFullName(parsed.fullName);
      filledCount++;
    }
    if (parsed.email) {
      setEmail(parsed.email);
      filledCount++;
    }
    if (parsed.phone) {
      setPhone(parsed.phone);
      filledCount++;
    }
    if (parsed.location) {
      setLocation(parsed.location);
      filledCount++;
    }
    if (parsed.major) {
      setMajor(parsed.major);
      filledCount++;
    }
    if (parsed.experience) {
      setExperience(parsed.experience);
      filledCount++;
    }
    if (parsed.tools) {
      setTools(parsed.tools);
      filledCount++;
    }
    if (parsed.portfolio) {
      setPortfolio(parsed.portfolio);
      filledCount++;
    }

    if (filledCount > 0) {
      setAutoFillSummary(
        `Auto-filled ${filledCount} field${filledCount > 1 ? 's' : ''} from your resume — please review and complete the remaining details.`
      );
    } else {
      setAutoFillSummary(
        'Resume attached! Could not extract text automatically (image/scanned PDF). You can paste your resume text below to auto-fill or type manually.'
      );
    }
  };

  const handleResumeUpload = async (file: File | null) => {
    if (!file) {
      setFileName(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('Resume file is too large. Maximum size is 5MB.');
      return;
    }

    setFileName(file.name);
    setIsParsing(true);
    setAutoFillSummary(null);

    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/careers/parse-resume', {
        method: 'POST',
        body: fd,
      });
      const json = (await res.json()) as {
        success?: boolean;
        parsed?: Record<string, string>;
      };
      if (json.success && json.parsed) {
        applyParsedFields(json.parsed);
      }
    } catch {
      setAutoFillSummary('Resume attached! Please review your details below.');
    } finally {
      setIsParsing(false);
    }
  };

  const handleParsePastedText = async () => {
    if (!pastedResumeText.trim()) return;
    setIsParsing(true);
    try {
      const fd = new FormData();
      fd.append('text', pastedResumeText);
      const res = await fetch('/api/careers/parse-resume', {
        method: 'POST',
        body: fd,
      });
      const json = (await res.json()) as {
        success?: boolean;
        parsed?: Record<string, string>;
      };
      if (json.success && json.parsed) {
        applyParsedFields(json.parsed);
        setShowPasteParser(false);
      }
    } finally {
      setIsParsing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const resumeFile = (formData.get('resume') as File) || null;

    const nameRegex = /^[a-zA-Z\s]{2,50}$/;
    if (!nameRegex.test(fullName.trim())) {
      alert('Please enter a valid full name (letters and spaces only).');
      setIsSubmitting(false);
      return;
    }

    const phoneRegex = /^\+?[\d\s-]{10,15}$/;
    if (!phoneRegex.test(phone.trim())) {
      alert('Please enter a valid phone number (10-15 digits, optional + prefix).');
      setIsSubmitting(false);
      return;
    }

    if (resumeFile && resumeFile.size > 5 * 1024 * 1024) {
      alert('Resume file is too large. Maximum size is 5MB.');
      setIsSubmitting(false);
      return;
    }

    formData.append('position', position);

    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.error || 'Failed to submit application. Please try again.');
        setIsSubmitting(false);
        return;
      }

      setIsSuccess(true);
      setTimeout(() => {
        onSuccess();
      }, 3000);
    } catch (err: unknown) {
      console.error('Submission error:', err);
      alert('Network error submitting application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 mb-6">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
          Application Submitted!
        </h3>
        <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto">
          Thank you for applying for the <span className="font-bold text-red-600 dark:text-red-400">{position}</span> role.
          We have received your application and sent a confirmation email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* STEP 1: Smart Resume Upload & Auto-Fill */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold font-heading uppercase tracking-wider text-red-600 dark:text-red-400">
              <Sparkles className="w-3.5 h-3.5" />
              Auto-Fill With Resume
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Upload your Resume/CV (PDF, DOCX, TXT) and we&apos;ll parse &amp; auto-fill your profile automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPasteParser((v) => !v)}
            className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-red-600 underline"
          >
            {showPasteParser ? 'Hide text parser' : 'Or paste resume text'}
          </button>
        </div>

        <div className="relative group">
          <input
            required
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              void handleResumeUpload(file);
            }}
          />
          <div
            className={`w-full px-4 py-7 rounded-xl border-2 border-dashed ${
              fileName
                ? 'border-red-600 bg-red-50/70 dark:bg-red-950/20'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950'
            } flex flex-col items-center justify-center group-hover:border-red-500 transition-all`}
          >
            {isParsing ? (
              <>
                <Loader2 className="h-7 w-7 text-red-600 animate-spin mb-2" />
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Parsing resume &amp; auto-filling fields...
                </p>
              </>
            ) : (
              <>
                <Upload
                  className={`h-7 w-7 mb-2 transition-colors ${
                    fileName ? 'text-red-600' : 'text-slate-400 group-hover:text-red-600'
                  }`}
                />
                <p className="text-sm text-foreground font-semibold text-center">
                  {fileName ? `Selected: ${fileName}` : 'Drop your resume here or click to browse'}
                </p>
                <p className="text-xs text-slate-500 mt-1">PDF, DOCX, DOC, TXT (Max 5MB)</p>
              </>
            )}
          </div>
        </div>

        {showPasteParser && (
          <div className="space-y-2 pt-1">
            <textarea
              rows={4}
              value={pastedResumeText}
              onChange={(e) => setPastedResumeText(e.target.value)}
              placeholder="Paste your resume text here to extract name, email, phone, education, and skills..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-foreground focus:outline-none focus:border-red-600"
            />
            <button
              type="button"
              onClick={() => void handleParsePastedText()}
              disabled={isParsing || !pastedResumeText.trim()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold disabled:opacity-50"
            >
              <FileText className="w-3.5 h-3.5" />
              Parse &amp; Auto-Fill
            </button>
          </div>
        )}

        {autoFillSummary && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{autoFillSummary}</span>
          </div>
        )}
      </div>

      {/* STEP 2: Candidate Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            Full Name *
          </label>
          <input
            required
            name="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            Email Address *
          </label>
          <input
            required
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            Phone Number *
          </label>
          <input
            required
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98000 00000"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            Current Location (City/State) *
          </label>
          <input
            required
            name="location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Bengaluru, India"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            Expected Internship Start Date *
          </label>
          <input
            required
            name="startDate"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            Currently enrolled in a degree program? *
          </label>
          <select
            required
            name="isEnrolled"
            value={isEnrolled}
            onChange={(e) => setIsEnrolled(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
          Primary Educational Background / Major *
        </label>
        <input
          required
          name="major"
          type="text"
          value={major}
          onChange={(e) => setMajor(e.target.value)}
          placeholder="e.g., B.Tech Computer Science, BCA, MBA Marketing"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            Experience Level (Projects Count) *
          </label>
          <select
            required
            name="experience"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
          >
            <option value="">Select experience level...</option>
            <option value="Less than 1 year">Less than 1 year</option>
            <option value="1-2 years">1-2 years</option>
            <option value="2+ years">2+ years</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            Confidence in Clean Code / Execution (1–10) *
          </label>
          <input
            required
            name="confidence"
            type="number"
            min="1"
            max="10"
            value={confidence}
            onChange={(e) => setConfidence(e.target.value)}
            placeholder="8"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
          Development Tools / Skills Proficient In *
        </label>
        <input
          required
          name="tools"
          type="text"
          value={tools}
          onChange={(e) => setTools(e.target.value)}
          placeholder="e.g., React, Next.js, TypeScript, Python, Figma, SEO"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
          Portfolio, GitHub, or LinkedIn URL (Optional)
        </label>
        <input
          name="portfolio"
          type="url"
          value={portfolio}
          onChange={(e) => setPortfolio(e.target.value)}
          placeholder="https://github.com/username"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:border-red-600 transition-all text-sm text-foreground"
        />
      </div>

      <button
        disabled={isSubmitting}
        type="submit"
        className="btn-primary w-full py-4 text-base disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Submitting Application...
          </>
        ) : (
          <>
            Submit Application <Send className="ml-2 h-5 w-5" />
          </>
        )}
      </button>
    </form>
  );
}
