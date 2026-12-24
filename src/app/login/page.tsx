'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import type { User } from '@supabase/supabase-js';
import { Code2, Lock, Mail, Loader2, ArrowRight, ArrowLeft, AlertCircle, CheckCircle2, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import Logo from '@/components/common/Logo';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorParam = searchParams.get('error');
  const initialError =
    errorParam === 'session_switched'
      ? 'Your session was switched in another tab. Please sign in again.'
      : errorParam === 'unauthorized_role'
      ? 'You do not have permission to access that portal.'
      : null;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError);
  const [success, setSuccess] = useState<string | null>(null);

  // Auto-redirect if already logged in (fast local session check)
  useEffect(() => {
    if (errorParam) return;
    let mounted = true;

    const checkUser = async () => {
      const { getActiveUser } = await import('@/lib/getActiveUser');
      const activeUser = await getActiveUser();
      if (!mounted || !activeUser) return;

      const activeEmail = (activeUser.email || '').toLowerCase().trim();
      let userRole = (activeEmail.includes('admin') || activeEmail === 'zayacodehub@gmail.com') ? 'admin' : 'intern';

      try {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', activeUser.id)
          .maybeSingle();

        if (profile?.role) {
          userRole = profile.role;
        }
      } catch (e) {
        console.warn('Auto-redirect role notice:', e);
      }

      if (!mounted) return;
      let targetPath = userRole === 'admin' ? '/admin' : '/intern';
      const nextPath = searchParams.get('next');
      if (nextPath) {
        if (userRole === 'admin' && nextPath.startsWith('/admin')) {
          targetPath = nextPath;
        } else if (userRole === 'intern' && nextPath.startsWith('/intern')) {
          targetPath = nextPath;
        }
      }

      router.replace(targetPath);
    };
    void checkUser();
    return () => {
      mounted = false;
    };
  }, [errorParam, router, searchParams]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    const cleanEmail = email.trim().toLowerCase();
    const isAdminUser = cleanEmail === 'zayacodehub@gmail.com' || cleanEmail.includes('admin');

    if (!isAdminUser && !cleanEmail.endsWith('@zayacodehub.com')) {
      setError('Personal email login is disabled for interns. Please log in using your official company email (e.g. name@zayacodehub.com).');
      setIsLoading(false);
      return;
    }

    try {
      console.log('Attempting login for:', cleanEmail);
      
      let loggedInUser: User | null = null;
      let userRole = 'intern';

      // 1. Try standard Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: password,
      });

      if (!authError && authData?.user) {
        loggedInUser = authData.user;
      } else {
        console.warn('Standard auth failed, trying API login fallback:', authError?.message);

        // 2. Server fallback repairs unconfirmed/orphan intern accounts and returns a valid session
        const apiRes = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: cleanEmail, password }),
        });
        const apiJson = await apiRes.json();

        if (apiJson.success && apiJson.session) {
          const { error: sessionError } = await supabase.auth.setSession(apiJson.session);
          if (sessionError) throw sessionError;

          loggedInUser = apiJson.user || apiJson.session.user;
          userRole = apiJson.role || 'intern';
        } else {
          throw new Error(apiJson.error || authError?.message || 'Invalid login credentials.');
        }
      }

      if (loggedInUser) {
        // Fetch role from profiles
        try {
          const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', loggedInUser.id)
            .maybeSingle();

          if (profile?.role) {
            userRole = profile.role;
          } else {
            const userEmail = loggedInUser.email || email;
            const fullName = loggedInUser.user_metadata?.full_name || 'Portal User';
            const defaultRole = (userEmail.toLowerCase().includes('admin') || userEmail === 'zayacodehub@gmail.com') ? 'admin' : 'intern';
            userRole = defaultRole;
            
            try {
              await supabase
                .from('profiles')
                .upsert({
                  id: loggedInUser.id,
                  email: userEmail,
                  full_name: fullName,
                  role: defaultRole
                });
            } catch (upsertErr) {
              console.warn('Client profile upsert notice:', upsertErr);
            }
          }
        } catch (e) {
          console.warn('Profile fetch notice during login:', e);
        }

        let targetPath = userRole === 'admin' ? '/admin' : '/intern';
        const nextPath = searchParams.get('next');
        if (nextPath) {
          if (userRole === 'admin' && nextPath.startsWith('/admin')) {
            targetPath = nextPath;
          } else if (userRole === 'intern' && nextPath.startsWith('/intern')) {
            targetPath = nextPath;
          }
        }
        
        console.log('Role-validated redirecting to:', targetPath);
        router.replace(targetPath);
      }
    } catch (err: unknown) {
      console.error('Login error:', err);
      const message =
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred. Please check your email and password.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError('Please enter your email address first');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login/reset-password`,
      });

      if (resetError) throw resetError;
      setSuccess('Password recovery email sent! Please check your inbox.');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to send recovery email';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-white dark:bg-slate-950">
      
      {/* Left Branding Pane (Hidden on mobile) */}
      <div
        className="hidden lg:flex flex-1 flex-col justify-between text-white p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #dc2626 100%)' }}
      >
        {/* Office Space Background Photo + Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/images/office-workspace.jpg"
            alt="ZAYA CODE HUB Office Workspace"
            fill
            priority
            sizes="50vw"
            className="object-cover object-center opacity-25 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/65 to-slate-950/80" />
        </div>

        <div className="relative z-10">
          <Logo forceWhite={true} size="lg" />
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold font-heading text-red-300 mb-6 backdrop-blur">
            <ShieldCheck className="w-4 h-4 text-red-400" />
            100% Remote-First Engineering Hub
          </div>
          <h1 className="font-heading text-5xl font-bold mb-6 leading-tight">
            Secure Access to Your <span className="text-red-400">Workspace</span>
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed mb-8">
            Manage your remote internships, collaborate on real-world projects, and access QR-verified certificates all in one centralized hub.
          </p>
          <div className="flex items-center gap-4 text-sm font-semibold font-heading tracking-widest uppercase text-red-400">
            <div className="w-12 h-[2px] bg-red-500" />
            Internship &amp; Admin Portal
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-sm text-slate-400">© {new Date().getFullYear()} Zaya Code Hub. All rights reserved.</p>
        </div>
      </div>

      {/* Right Login Pane */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-24 xl:px-32 relative">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md mx-auto"
        >
          {/* Mobile Logo (Visible only on small screens) */}
          <div className="lg:hidden text-center mb-10">
            <Link href="/" className="inline-flex items-center space-x-2 mb-4">
              <Code2 className="h-10 w-10 text-red-600" />
              <span className="text-2xl font-black tracking-tight text-foreground uppercase font-heading">
                Zaya<span className="text-red-600">Code</span>Hub
              </span>
            </Link>
             <h1 className="font-heading text-3xl font-bold text-foreground">Welcome Back</h1>
            <p className="text-slate-500 mt-2">Sign in to your account</p>
          </div>

          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold font-heading text-slate-500 hover:text-red-600 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
          </div>

          <div className="hidden lg:block mb-10">
            <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white mb-2">Welcome Back</h1>
            <p className="text-slate-500 font-medium">Please enter your credentials to sign in.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 flex items-center space-x-3 text-red-600 dark:text-red-400 text-sm">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <p className="font-medium">{error}</p>
              </motion.div>
            )}

            {success && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-2xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 flex items-center space-x-3 text-green-600 dark:text-green-400 text-sm">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <p className="font-medium">{success}</p>
              </motion.div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-red-600 transition-colors" />
                </div>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@zayacodehub.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:border-red-600 focus:bg-white dark:focus:bg-slate-950 transition-all text-foreground font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Password</label>
                <button 
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm font-bold text-red-600 hover:text-red-700 transition-colors disabled:text-slate-400"
                  disabled={isLoading}
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-red-600 transition-colors" />
                </div>
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:border-red-600 focus:bg-white dark:focus:bg-slate-950 transition-all text-foreground font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-red-600 transition-colors rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="btn-primary w-full py-4 mt-4 text-base disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : (
                <>Sign In Securely <ArrowRight className="ml-3 h-5 w-5" /></>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm font-medium text-slate-500 bg-slate-100 dark:bg-slate-900 py-3 px-4 rounded-xl inline-block">
              Access restricted to authorized team members and interns.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
