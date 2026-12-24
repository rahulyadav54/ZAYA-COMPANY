import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarPlus, Compass, Cpu, MapPin, Rocket, ShieldCheck, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero-section flex items-center justify-center relative pt-6 pb-16 lg:pb-24">
      {/* Floating Deco Blurs */}
      <div className="absolute top-20 right-16 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-36 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="hero-badge">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                Software, Thoughtfully Built
              </span>
              <span className="hero-badge">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                AI &amp; Full-Stack Engineering
              </span>
              <span className="hero-badge">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Bengaluru &amp; Nepal
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] text-white leading-[1.1] tracking-tight mb-6">
              Make Your Next Big Idea{' '}
              <span className="text-blue-400">Work In The Real World.</span>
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
                <MapPin className="h-4 w-4 text-blue-400" /> Bengaluru, India (HQ)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-cyan-400" /> Lalitpur, Nepal
              </span>
              <Link
                href="/best-it-company-in-nepal"
                className="font-medium text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 transition-colors"
              >
                Nepal Operations <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Product Showcase Visual */}
          <div className="flex justify-center relative">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <div className="animate-float-slow relative w-full aspect-square sm:aspect-[4/3.6] bg-gradient-to-br from-blue-600/20 to-slate-700/30 rounded-3xl border border-white/15 shadow-2xl overflow-hidden">
                <Image
                  src="/images/ai-zaya-app.png"
                  alt="AI ZAYA mobile and web platform preview"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-cyan-300 font-heading">
                      Built by ZAYA
                    </p>
                    <p className="text-lg sm:text-xl font-bold text-white font-heading mt-0.5">
                      Ideas Become Products.
                    </p>
                  </div>
                  <Link
                    href="/ai-zaya"
                    aria-label="Explore AI ZAYA"
                    className="w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-lg transition shrink-0"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              {/* Floating Info Card Top Left */}
              <div className="hidden sm:block absolute -top-5 -left-6 bg-white dark:bg-slate-800 rounded-xl px-4 py-3 shadow-xl border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center">
                    <Rocket className="w-4 h-4 text-blue-600 dark:text-blue-400" />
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

              {/* Floating Info Card Bottom Right */}
              <div className="hidden sm:block absolute -bottom-4 -right-5 bg-white dark:bg-slate-800 rounded-xl px-4 py-3 shadow-xl border border-slate-100 dark:border-slate-700">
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
