'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, Mail, Phone } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function TopPromoBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const pathname = usePathname();

  const isDashboard = pathname?.startsWith('/admin') || pathname?.startsWith('/intern');
  if (isDashboard || !isVisible) return null;

  return (
    <div className="topbar py-2 text-white text-xs sm:text-sm relative z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pr-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <strong className="text-red-400 font-heading">24/7 Support:</strong>
              <a href="tel:+917033399183" className="inline-flex items-center gap-1 hover:text-red-400 transition-colors">
                <Phone className="h-3 w-3 hidden sm:inline" />
                +91 7033399183
              </a>
            </span>
            <span className="hidden md:flex items-center gap-2 text-slate-400">
              <span>|</span>
              <a href="mailto:zayacodehub@gmail.com" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <Mail className="h-3.5 w-3.5 text-red-400" />
                zayacodehub@gmail.com
              </a>
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-slate-400 text-xs">
            <span>100% Remote-First · India &amp; Nepal Teams</span>
            <span>|</span>
            <Link href="/careers" className="text-red-400 hover:text-red-300 font-medium transition-colors">
              Remote Internships Open →
            </Link>
          </div>
        </div>
      </div>

      <button
        onClick={() => setIsVisible(false)}
        className="text-white/50 hover:text-white p-1 rounded hover:bg-white/10 transition-colors absolute right-3 top-1/2 -translate-y-1/2"
        aria-label="Close Announcement"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
