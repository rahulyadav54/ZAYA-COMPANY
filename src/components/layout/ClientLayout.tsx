'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp } from 'lucide-react';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AiZayaLaunchModal from "@/components/layout/AiZayaLaunchModal";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [showScrollTop, setShowScrollTop] = useState(false);

  const isDashboard = pathname?.startsWith('/admin') || pathname?.startsWith('/intern');
  const isExamRoom =
    (pathname?.startsWith('/practice/') && pathname !== '/practice' && pathname !== '/practice/code') ||
    (pathname?.startsWith('/practice/code/') && pathname !== '/practice/code');

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (isDashboard || isExamRoom) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-full flex flex-col bg-background text-foreground">
      <Header />
      <AiZayaLaunchModal />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />

      {/* Scroll-to-Top Floating Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full text-white flex items-center justify-center shadow-lg transition-all duration-300 ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        style={{
          background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
          boxShadow: '0 4px 20px rgba(220, 38, 38, 0.45)',
        }}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
