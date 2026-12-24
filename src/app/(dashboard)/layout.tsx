'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  CheckSquare,
  User,
  Bell,
  LogOut,
  Menu,
  X,
  Code2,
  Users,
  Settings,
  FileText,
  Briefcase,
  Newspaper,
  ShieldCheck,
  Mail,
  Award,
  IdCard,
  GraduationCap,
  BookOpen,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  Moon,
  Sun,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useQueryClient } from '@tanstack/react-query';
import { cn } from '@/lib/utils';
import Logo from '@/components/common/Logo';
import { supabase } from '@/lib/supabaseClient';
import AdminCommandPalette from '@/components/admin/AdminCommandPalette';

interface LiveAlert {
  id: string;
  title: string;
  detail: string;
  time: string;
  href: string;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [userData, setUserData] = useState<string | null>(null);
  const [resolvedRole, setResolvedRole] = useState<'admin' | 'intern' | null>(null);
  const [adminRoleLabel, setAdminRoleLabel] = useState<string>('Super Admin');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBellOpen, setIsBellOpen] = useState(false);
  const [liveAlerts, setLiveAlerts] = useState<LiveAlert[]>([]);
  const [toastAlert, setToastAlert] = useState<LiveAlert | null>(null);

  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const queryClient = useQueryClient();

  const isAdminPath = pathname.startsWith('/admin');
  const isInternPath = pathname.startsWith('/intern');

  useEffect(() => {
    const id = window.setTimeout(() => {
      setMounted(true);
      try {
        const saved = localStorage.getItem('zaya_admin_sidebar_collapsed');
        if (saved === 'true') setIsCollapsed(true);
      } catch {
        // ignore
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  // Ctrl+K / Cmd+K global search shortcut
  useEffect(() => {
    if (!isAdminPath) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAdminPath]);

  // Verify auth & role once on mount
  useEffect(() => {
    if (resolvedRole) {
      if (resolvedRole === 'admin' && isInternPath) {
        router.replace('/admin');
      } else if (resolvedRole === 'intern' && isAdminPath) {
        router.replace('/intern');
      }
      return;
    }

    async function checkRole() {
      try {
        const { getActiveUser } = await import('@/lib/getActiveUser');
        const activeUser = await getActiveUser();

        if (!activeUser) {
          router.replace('/login');
          return;
        }

        setUserId(activeUser.id);
        const name = activeUser.user_metadata?.full_name || activeUser.email?.split('@')[0] || 'User';
        setUserData(name);

        const activeEmail = (activeUser.email || '').toLowerCase().trim();
        let userRole: 'admin' | 'intern' =
          activeEmail.includes('admin') || activeEmail === 'zayacodehub@gmail.com' ? 'admin' : 'intern';

        try {
          const { data: profile } = await supabase
            .from('profiles')
            .select('role, full_name, admin_role')
            .eq('id', activeUser.id)
            .maybeSingle();

          if (profile?.role === 'admin' || profile?.role === 'intern') {
            userRole = profile.role;
          }
          if (profile?.full_name) {
            setUserData(profile.full_name);
          }
          if (profile?.admin_role === 'manager') setAdminRoleLabel('Manager');
          else if (profile?.admin_role === 'reviewer') setAdminRoleLabel('Reviewer');
          else setAdminRoleLabel('Super Admin');
        } catch (e) {
          console.warn('Profile role fetch notice:', e);
        }

        setResolvedRole(userRole);

        if (userRole === 'admin' && isInternPath) {
          router.replace('/admin');
          return;
        }
        if (userRole === 'intern' && isAdminPath) {
          router.replace('/intern');
          return;
        }
      } catch (err) {
        console.error('Auth check failed:', err);
      } finally {
        setIsLoading(false);
      }
    }

    void checkRole();
  }, [resolvedRole, router, isAdminPath, isInternPath]);

  // Live Realtime updates for Admin (applications, messages, submissions, intern logins)
  useEffect(() => {
    if (!userId || !isAdminPath) return;

    const pushAlert = (title: string, detail: string, href: string) => {
      const alertItem: LiveAlert = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title,
        detail,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        href,
      };
      setLiveAlerts((prev) => [alertItem, ...prev].slice(0, 10));
      setToastAlert(alertItem);
      setHasNewMessage(true);
      void queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      setTimeout(() => {
        setToastAlert((cur) => (cur?.id === alertItem.id ? null : cur));
      }, 5000);
    };

    const channel = supabase
      .channel('admin_live_updates')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'applications' }, (payload) => {
        const name = (payload.new as { full_name?: string; position?: string })?.full_name || 'New Candidate';
        const pos = (payload.new as { position?: string })?.position || 'Internship';
        pushAlert('New Application', `${name} applied for ${pos}`, '/admin/applications');
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'contact_messages' }, (payload) => {
        const name = (payload.new as { name?: string; subject?: string })?.name || 'Visitor';
        pushAlert('New Message', `${name} sent an inquiry`, '/admin/messages');
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'submissions' }, (payload) => {
        const name = (payload.new as { cert_full_name?: string })?.cert_full_name || 'Intern';
        pushAlert('New Submission', `${name} submitted a project`, '/admin/submissions');
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles' }, (payload) => {
        const row = payload.new as { full_name?: string; last_login?: string };
        const oldRow = payload.old as { last_login?: string };
        if (row.last_login && row.last_login !== oldRow?.last_login) {
          pushAlert('Intern Login', `${row.full_name || 'An intern'} signed in`, '/admin/interns');
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, isAdminPath, queryClient]);

  // Intern realtime message notification
  useEffect(() => {
    if (!userId || isAdminPath) return;

    const channel = supabase
      .channel('message_notifications')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'intern_messages' },
        (payload) => {
          if (payload.new.intern_id === userId && payload.new.sender_type === 'admin') {
            if (pathname !== '/intern/messages') {
              setHasNewMessage(true);
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, pathname, isAdminPath]);

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('zaya_admin_sidebar_collapsed', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.warn('Sign out notice:', e);
    }
    try {
      localStorage.removeItem('zaya_intern_session');
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {
      console.warn('Storage clear notice:', e);
    }
    window.location.href = '/login';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-500 font-medium text-xs tracking-wide">Loading workspace...</p>
        </div>
      </div>
    );
  }

  const isAdmin = isAdminPath;
  const showNewMessage = hasNewMessage && pathname !== '/intern/messages';

  const links = isAdmin
    ? [
        {
          section: 'OVERVIEW',
          items: [
            { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
            { name: 'Applications', href: '/admin/applications', icon: FileText },
            { name: 'Manage Interns', href: '/admin/interns', icon: Users },
            { name: 'Submissions', href: '/admin/submissions', icon: CheckSquare },
          ],
        },
        {
          section: 'CONTENT & EXAMS',
          items: [
            { name: 'Exam Portal', href: '/admin/exams', icon: GraduationCap },
            { name: 'Question Bank', href: '/admin/questions', icon: BookOpen },
            { name: 'Manage Careers', href: '/admin/careers', icon: Briefcase },
            { name: 'Manage Magazine', href: '/admin/magazine', icon: Newspaper },
            { name: 'Placement Portal', href: '/admin/placement', icon: Briefcase },
          ],
        },
        {
          section: 'SYSTEM',
          items: [
            { name: 'Messages', href: '/admin/messages', icon: Mail },
            { name: 'User Management', href: '/admin/users', icon: ShieldCheck },
            { name: 'Settings & Audit', href: '/admin/settings', icon: Settings },
          ],
        },
      ]
    : [
        {
          section: 'MAIN MENU',
          items: [
            { name: 'My Tasks', href: '/intern', icon: CheckSquare },
            { name: 'Proctored Exams', href: '/intern/exams', icon: GraduationCap },
            { name: 'Coding Skill Arena', href: '/intern/code', icon: Code2 },
            { name: 'Submission', href: '/intern/submit', icon: FileText },
            { name: 'Messages', href: '/intern/messages', icon: Mail },
          ],
        },
        {
          section: 'MY CREDENTIALS',
          items: [
            { name: 'My Certificates', href: '/intern/certificates', icon: Award },
            { name: 'ID Card', href: '/intern/id-card', icon: IdCard },
            { name: 'My Profile', href: '/intern/profile', icon: User },
          ],
        },
        {
          section: 'SYSTEM',
          items: [{ name: 'Settings', href: '/intern/settings', icon: Settings }],
        },
      ];

  const isExamRoom =
    (pathname.startsWith('/intern/exams/') && pathname !== '/intern/exams') ||
    (pathname.startsWith('/practice/') && pathname !== '/practice' && pathname !== '/practice/code') ||
    (pathname.startsWith('/intern/code/') && pathname !== '/intern/code');

  if (isExamRoom) {
    return (
      <div className="min-h-screen bg-slate-950 text-white w-full overflow-x-hidden">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-200 relative">
      {/* Mobile Drawer Overlay Backdrop */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Collapsible Linear/Stripe-Style Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-200 lg:translate-x-0 lg:static lg:inset-0 flex flex-col justify-between overflow-hidden',
          isCollapsed ? 'w-16' : 'w-64',
          isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full'
        )}
      >
        <div className="h-full flex flex-col justify-between overflow-hidden">
          <div className="flex-1 flex flex-col min-h-0">
            {/* Sidebar Header */}
            <div className="h-14 px-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
              {!isCollapsed && (
                <Logo subtitle={isAdmin ? 'Admin Console' : 'Intern Portal'} size="sm" />
              )}
              <button
                type="button"
                onClick={toggleCollapse}
                title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                className="hidden lg:inline-flex p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {isCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 p-2 space-y-4 overflow-y-auto custom-scrollbar">
              {links.map((group, groupIdx) => (
                <div key={groupIdx} className="space-y-0.5">
                  {!isCollapsed && (
                    <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2.5 py-1">
                      {group.section}
                    </p>
                  )}
                  {group.items.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        title={isCollapsed ? link.name : undefined}
                        onClick={() => setIsSidebarOpen(false)}
                        className={cn(
                          'flex items-center justify-between px-2.5 py-2 rounded-lg transition-colors text-xs font-medium relative group',
                          isActive
                            ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-semibold'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                        )}
                      >
                        <div className={cn('flex items-center', isCollapsed ? 'mx-auto' : 'space-x-2.5')}>
                          <link.icon
                            className={cn(
                              'h-4 w-4 shrink-0',
                              isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300'
                            )}
                          />
                          {!isCollapsed && <span>{link.name}</span>}
                        </div>

                        {!isCollapsed && link.name === 'Messages' && showNewMessage && !pathname.includes(link.href) && (
                          <span className="w-2 h-2 bg-blue-600 rounded-full" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>

          {/* Sidebar Footer Sign Out (Destructive Red) */}
          <div className="p-2 border-t border-slate-200 dark:border-slate-800 shrink-0">
            <button
              type="button"
              onClick={handleLogout}
              title={isCollapsed ? 'Sign Out' : undefined}
              className="flex items-center justify-center lg:justify-start gap-2.5 px-2.5 py-2 w-full rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors text-xs font-semibold"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              {!isCollapsed && <span>Sign Out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Compact SaaS Top Bar (h-14) */}
        <header className="h-14 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-6 shrink-0 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle Navigation Menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            {isAdmin ? (
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-xs text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 transition-colors w-44 sm:w-64 justify-between"
              >
                <span className="flex items-center gap-2 truncate">
                  <Search className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Search workspace...</span>
                </span>
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded">
                  Ctrl K
                </kbd>
              </button>
            ) : (
              <h2 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                Remote Intern Portal
              </h2>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            )}

            {/* Working Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsBellOpen((prev) => !prev);
                  setHasNewMessage(false);
                }}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
                title="Live Notifications"
              >
                <Bell className="h-4 w-4" />
                {(showNewMessage || liveAlerts.length > 0) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full" />
                )}
              </button>

              {isBellOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white">
                      Live Activity ({liveAlerts.length})
                    </span>
                    {liveAlerts.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setLiveAlerts([])}
                        className="text-[11px] text-blue-600 hover:underline"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                    {liveAlerts.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-400">
                        Listening for live updates...
                      </div>
                    ) : (
                      liveAlerts.map((a) => (
                        <Link
                          key={a.id}
                          href={a.href}
                          onClick={() => setIsBellOpen(false)}
                          className="block px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-900 dark:text-white">
                              {a.title}
                            </span>
                            <span className="text-[10px] text-slate-400">{a.time}</span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                            {a.detail}
                          </p>
                        </Link>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User & Role Pill */}
            <div className="h-8 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center gap-2 text-slate-700 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-700">
              <User className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span className="hidden sm:inline truncate max-w-[120px]">
                {userData || (isAdmin ? 'Admin' : 'Intern')}
              </span>
              {isAdmin && (
                <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-semibold">
                  {adminRoleLabel}
                </span>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>

      {/* Global Search Command Palette (Ctrl+K) */}
      {isAdmin && (
        <AdminCommandPalette isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      )}

      {/* Live Toast Notification */}
      {toastAlert && (
        <Link
          href={toastAlert.href}
          className="fixed bottom-4 right-4 z-50 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 shadow-xl flex items-center gap-3 max-w-xs"
        >
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse shrink-0" />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">{toastAlert.title}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{toastAlert.detail}</div>
          </div>
        </Link>
      )}
    </div>
  );
}
