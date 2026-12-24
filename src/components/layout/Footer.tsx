'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/common/Logo';
import { Mail, Phone, MapPin, PhoneCall, ArrowRight } from 'lucide-react';

const footerLinks = {
  company: [
    { name: 'AI ZAYA App', href: '/ai-zaya' },
    { name: 'About Us', href: '/about' },
    { name: 'Careers & Internships', href: '/careers' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Magazine', href: '/magazine' },
    { name: 'Contact', href: '/contact' },
  ],
  services: [
    { name: 'Web Development', href: '/services' },
    { name: 'App Development', href: '/services' },
    { name: 'UI/UX Design', href: '/services' },
    { name: 'Custom Software & AI', href: '/services' },
    { name: 'Placement Prep', href: '/placement-prep' },
    { name: 'Verify Certificate', href: '/verify' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
    { name: 'Cookie Policy', href: '/cookie-policy' },
    { name: 'Verify ID Card', href: '/verify-id' },
  ],
};

export default function Footer() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith('/admin') || pathname?.startsWith('/intern');

  if (isDashboard) return null;

  return (
    <div className="w-full">
      {/* Footer Top Highlight Strip (Template Pattern) */}
      <div
        style={{ background: 'linear-gradient(90deg, #7f1d1d 0%, #dc2626 50%, #7f1d1d 100%)' }}
        className="py-5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center shrink-0">
                <PhoneCall className="w-6 h-6 text-white" />
              </div>
              <div className="text-white">
                <h4 className="font-heading font-bold text-base sm:text-lg">
                  Ready to Build Your Next Digital Product?
                </h4>
                <p className="text-red-100 text-xs sm:text-sm">
                  Talk directly with our Bengaluru &amp; Lalitpur engineering team.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="tel:+917033399183"
                className="bg-white text-red-600 font-heading font-bold px-5 py-2.5 rounded-lg hover:bg-red-50 transition-all text-sm whitespace-nowrap flex items-center gap-2 shadow-lg"
              >
                <Phone className="w-4 h-4" />
                +91 7033399183
              </a>
              <Link
                href="/contact"
                className="border border-white/40 text-white font-heading font-semibold px-5 py-2.5 rounded-lg hover:bg-white/10 transition-all text-sm whitespace-nowrap flex items-center gap-2"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dark Footer */}
      <footer className="site-footer border-t border-slate-800/80 pb-8 pt-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {/* Brand */}
            <div className="space-y-5">
              <Logo size="md" forceWhite />
              <p className="text-sm leading-7 text-slate-400">
                Empowering businesses through cutting-edge software solutions and nurturing the next generation of IT professionals across India and Nepal.
              </p>
              <Link
                href="/contact"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold font-heading text-red-400 transition hover:text-white"
              >
                Talk to our team <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="mb-5 text-sm font-bold font-heading uppercase tracking-wider text-white">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-red-400"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services & Learning Links */}
            <div>
              <h4 className="mb-5 text-sm font-bold font-heading uppercase tracking-wider text-white">
                Services & Learning
              </h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-red-400"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-5">
              <h4 className="mb-5 text-sm font-bold font-heading uppercase tracking-wider text-white">
                Get in Touch
              </h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 text-sm text-slate-400">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <span>
                    <strong className="text-slate-200">100% Remote-First Company</strong>
                    <br />
                    <span className="text-xs text-slate-400">
                      Distributed teams in Bengaluru, India &amp; Lalitpur, Nepal (No physical walk-in office)
                    </span>
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-slate-400">
                  <Phone className="h-5 w-5 shrink-0 text-red-400" />
                  <a href="tel:+917033399183" className="hover:text-white transition">
                    +91 7033399183
                  </a>
                </div>
                <div className="flex items-start space-x-3 text-sm text-slate-400">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <div className="space-y-1.5">
                    <p>
                      <span className="text-slate-500">General:</span>{' '}
                      <a href="mailto:zayacodehub@gmail.com" className="transition hover:text-white">
                        zayacodehub@gmail.com
                      </a>
                    </p>
                    <p>
                      <span className="text-slate-500">HR & careers:</span>{' '}
                      <a href="mailto:hr@zayacodehub.in" className="transition hover:text-white">
                        hr@zayacodehub.in
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between space-y-4 border-t border-slate-800/80 pt-7 md:flex-row md:space-y-0">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} ZAYA CODE HUB. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-slate-500 transition-colors hover:text-white"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
