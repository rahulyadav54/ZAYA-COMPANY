import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  CalendarPlus,
  CheckCircle2,
  Compass,
  Cpu,
  Globe,
  Layers,
  MapPin,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
} from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero-section flex items-center justify-center relative pt-6 pb-16 lg:pb-24">
      {/* Floating Deco Blurs */}
      <div className="absolute top-20 right-16 w-72 h-72 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-36 left-10 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="hero-badge">
                <Sparkles className="w-3.5 h-3.5 text-red-500" />
                Software, Thoughtfully Built
              </span>
              <span className="hero-badge">
                <Cpu className="w-3.5 h-3.5 text-sky-400" />
                AI &amp; Full-Stack Engineering
              </span>
              <span className="hero-badge">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Bengaluru &amp; Nepal
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] text-white leading-[1.1] tracking-tight mb-6">
              Make Your Next Big Idea{' '}
              <span className="text-red-400">Work In The Real World.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              ZAYA CODE HUB designs and builds custom websites, mobile apps, AI products, and enterprise software for teams ready to move forward across India, Nepal, and beyond.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#consultation" className="btn-primary text-base py-3.5 px-7">
                <CalendarPlus className="w-5 h-5" />
                Schedule Consultation
              </a>
              <Link href="/portfolio" className="btn-outline text-base py-3.5 px-7">
                <Compass className="w-5 h-5" />
                Explore Our Products
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 sm:gap-8 pt-2">
              <div>
                <div className="font-heading font-bold text-3xl text-white">6+</div>
                <div className="text-slate-400 text-sm">Flagship Products</div>
              </div>
              <div className="border-l border-white/20 pl-6 sm:pl-8">
                <div className="font-heading font-bold text-3xl text-white">2 Offices</div>
                <div className="text-slate-400 text-sm">Bengaluru &amp; Lalitpur</div>
              </div>
              <div className="border-l border-white/20 pl-6 sm:pl-8">
                <div className="font-heading font-bold text-3xl text-white">98%</div>
                <div className="text-slate-400 text-sm">Client Satisfaction</div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-red-400" /> Bengaluru, India (HQ)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sky-400" /> Lalitpur, Nepal
              </span>
              <Link
                href="/best-it-company-in-nepal"
                className="font-medium text-red-400 hover:text-red-300 inline-flex items-center gap-1 transition-colors"
              >
                Nepal Operations <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Cohesive Engineering & Product Showcase Card */}
          <div className="flex justify-center relative py-4">
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Ambient Glow */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-red-600/25 via-slate-700/20 to-slate-900/60 blur-2xl pointer-events-none" />

              {/* Main Card */}
              <div className="animate-float-slow relative rounded-3xl bg-slate-900/95 backdrop-blur-xl border border-white/15 shadow-2xl p-6 sm:p-7">
                {/* Window Bar */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-red-400" />
                      zaya-platform.ts
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 font-heading">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Production Ready
                  </span>
                </div>

                {/* Code Block */}
                <div className="rounded-2xl bg-slate-950/90 border border-white/10 p-4 font-mono text-xs leading-relaxed mb-5 overflow-x-auto">
                  <div className="text-slate-500">{'// ZAYA CODE HUB Engineering Stack'}</div>
                  <div className="mt-1">
                    <span className="text-red-400">const</span>{' '}
                    <span className="text-sky-300">zayaSolution</span>{' '}
                    <span className="text-slate-400">=</span>{' '}
                    <span className="text-amber-300">buildProduct</span>
                    <span className="text-slate-300">({'{'}</span>
                  </div>
                  <div className="pl-4 text-slate-300">
                    stack: <span className="text-emerald-300">[&apos;Next.js&apos;, &apos;Mobile&apos;, &apos;AI ZAYA&apos;, &apos;Cloud&apos;]</span>,
                  </div>
                  <div className="pl-4 text-slate-300">
                    hubs: <span className="text-emerald-300">[&apos;Bengaluru&apos;, &apos;Lalitpur&apos;]</span>,
                  </div>
                  <div className="pl-4 text-slate-300">
                    quality: <span className="text-red-300">&apos;Enterprise Grade&apos;</span>
                  </div>
                  <div className="text-slate-300">{'});'}</div>
                </div>

                {/* 2x2 Capability Grid */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 hover:bg-white/10 transition">
                    <div className="flex items-center gap-2.5 mb-1">
                      <div className="w-8 h-8 rounded-lg bg-red-600/20 flex items-center justify-center">
                        <Bot className="w-4 h-4 text-red-400" />
                      </div>
                      <span className="font-heading font-semibold text-sm text-white">AI ZAYA</span>
                    </div>
                    <p className="text-[11px] text-slate-400">50+ Voice Languages</p>
                  </div>

                  <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 hover:bg-white/10 transition">
                    <div className="flex items-center gap-2.5 mb-1">
                      <div className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center">
                        <Globe className="w-4 h-4 text-sky-400" />
                      </div>
                      <span className="font-heading font-semibold text-sm text-white">Web &amp; SaaS</span>
                    </div>
                    <p className="text-[11px] text-slate-400">Fast Cloud Apps</p>
                  </div>

                  <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 hover:bg-white/10 transition">
                    <div className="flex items-center gap-2.5 mb-1">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                        <Smartphone className="w-4 h-4 text-emerald-400" />
                      </div>
                      <span className="font-heading font-semibold text-sm text-white">Mobile Apps</span>
                    </div>
                    <p className="text-[11px] text-slate-400">Android &amp; Native</p>
                  </div>

                  <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 hover:bg-white/10 transition">
                    <div className="flex items-center gap-2.5 mb-1">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                        <Layers className="w-4 h-4 text-amber-400" />
                      </div>
                      <span className="font-heading font-semibold text-sm text-white">Custom ERP</span>
                    </div>
                    <p className="text-[11px] text-slate-400">School &amp; Health Tech</p>
                  </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Ideas Become Products</span>
                  </div>
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold font-heading text-white bg-red-600 hover:bg-red-500 px-3.5 py-2 rounded-lg transition"
                  >
                    View Portfolio <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Floating Info Card Top Left */}
              <div className="hidden sm:block absolute -top-5 -left-6 bg-white dark:bg-slate-800 rounded-xl px-4 py-3 shadow-xl border border-slate-100 dark:border-slate-700 z-20">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-red-100 dark:bg-red-900/40 rounded-full flex items-center justify-center">
                    <Rocket className="w-4 h-4 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                      End-to-End Delivery
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Design · Build · Scale
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Info Card Bottom Left (cleanly separated from bottom-right CTA) */}
              <div className="hidden sm:block absolute -bottom-5 -left-6 bg-white dark:bg-slate-800 rounded-xl px-4 py-3 shadow-xl border border-slate-100 dark:border-slate-700 z-20">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                      Free Discovery Call
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Available Today
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
