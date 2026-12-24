export const metadata = {
  title: 'ZAYA CODE HUB | IT Company in Bengaluru & Nepal',
  description:
    'ZAYA CODE HUB is headquartered in Bengaluru, India, with an office in Lalitpur, Nepal. We build custom websites, mobile apps, AI solutions, and business software.',
};

import Hero from '@/components/home/Hero';
import ServicesGrid from '@/components/home/ServicesGrid';
import TeamSection from '@/components/home/TeamSection';
import {
  ConsultationBookingSection,
  TestimonialsSection,
  FaqSection,
  NewsletterSection,
} from '@/components/home/HomeInteractiveSections';
import {
  ArrowRight,
  Bot,
  Stethoscope,
  GraduationCap,
  BookOpen,
  ShieldAlert,
  ShoppingBag,
  PhoneCall,
  Star,
  Users,
  Cpu,
  ShieldCheck,
  Building2,
  GitBranch,
  ClipboardList,
  Compass,
  Code2,
  Rocket,
  LayoutGrid,
  Rss,
  Calendar,
  MapPin,
  Clock,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import AiZayaMobileMockup from '@/components/common/AiZayaMobileMockup';
import ZayaPopupLoader from '@/components/home/ZayaPopupLoader';

const products = [
  {
    id: 'ai-zaya',
    name: 'AI ZAYA',
    category: 'AI & Productivity',
    href: '/ai-zaya',
    image: '/images/ai-zaya-app.png',
    icon: Bot,
    featured: true,
    gradient: 'from-red-600 to-red-800',
    iconBg: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
    shortDesc:
      'AI-powered intelligent assistant featuring 50+ language voice interaction, study support, writing assistance, and Brain Game Assistant.',
    meta: '50+ Languages · Voice & Study AI',
  },
  {
    id: 'nepcare',
    name: 'NepCare',
    category: 'Healthcare & Telemedicine',
    href: '/portfolio',
    image: '/images/nepcare-app.png',
    icon: Stethoscope,
    featured: false,
    gradient: '',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
    shortDesc:
      'Digital healthcare and telemedicine platform facilitating doctor discovery, video consultations, hospital listings, and medicine reminders.',
    meta: 'Telemedicine & Clinic Network',
  },
  {
    id: 'zaya-school',
    name: 'ZAYA School',
    category: 'School Management',
    href: '/portfolio',
    image: '/images/zaya-school.png',
    icon: GraduationCap,
    featured: false,
    gradient: '',
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
    shortDesc:
      'Comprehensive school management platform featuring 4 dedicated panels for Admins, Teachers, Students, and Parents.',
    meta: '4 Dedicated Role Panels',
  },
  {
    id: 'zaya-learn',
    name: 'ZAYA Learn',
    category: 'Digital Education eBooks',
    href: '/portfolio',
    image: '/images/zaya-learn.png',
    icon: BookOpen,
    featured: false,
    gradient: '',
    iconBg: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    shortDesc:
      'Digital eBook and course reading platform for programming languages including Python, C++, Java, JavaScript, and Web Development.',
    meta: 'Interactive Programming Library',
  },
  {
    id: 'surakshanep',
    name: 'SurakshaNep',
    category: 'Emergency & Public Safety',
    href: '/portfolio',
    image: '/images/surakshanep-app.png',
    icon: ShieldAlert,
    featured: false,
    gradient: '',
    iconBg: 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400',
    shortDesc:
      'Emergency response platform with 1-tap SOS alerts, live location sharing, police/ambulance dispatch, and quick women safety alerts.',
    meta: '24/7 SOS & Live Dispatch',
  },
  {
    id: 'zayamart',
    name: 'ZAYAMART',
    category: 'Local Market & Grocery Delivery',
    href: '/portfolio',
    image: '/images/zayamart-app.png',
    icon: ShoppingBag,
    featured: true,
    gradient: 'from-slate-800 to-slate-900',
    iconBg: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
    shortDesc:
      'Direct farmer-to-consumer digital marketplace enabling rapid delivery of fresh produce, organic food, and groceries within minutes/hours.',
    meta: 'Direct Farm-to-Door Commerce',
  },
];

const magazineHighlights = [
  {
    tag: 'AI Engineering',
    date: 'Tech Insights',
    title: 'How Multilingual Voice AI Is Transforming Education & Support',
    excerpt:
      'Inside the architecture of AI ZAYA and how 50+ language voice models make digital tools accessible to every learner.',
    gradient: 'from-blue-600 to-indigo-700',
  },
  {
    tag: 'Product Design',
    date: 'Engineering Blog',
    title: 'Building Multi-Role SaaS Platforms for Schools & Clinics',
    excerpt:
      'Lessons from designing ZAYA School and NepCare with fast, intuitive dashboards for non-technical everyday users.',
    gradient: 'from-cyan-600 to-blue-700',
  },
  {
    tag: 'Career Growth',
    date: 'Placement Prep',
    title: 'Cracking Full-Stack & Aptitude Rounds: A Practical Roadmap',
    excerpt:
      'How structured coding challenges, timed mock tests, and real internship projects prepare graduates for top tech teams.',
    gradient: 'from-indigo-600 to-purple-700',
  },
];

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <ZayaPopupLoader />
      {/* 1. HERO */}
      <Hero />

      {/* 2. HIGHLIGHT ACTION BANNER */}
      <div className="bg-red-600 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-white">
              <span className="w-3 h-3 bg-white rounded-full animate-pulse shrink-0" />
              <span className="font-heading font-semibold text-base">
                Need Custom Software, Mobile Apps, or AI Automation?
              </span>
              <span className="text-red-200 text-sm hidden md:block">
                Our Bengaluru &amp; Lalitpur engineering teams are ready to help.
              </span>
            </div>
            <a
              href="tel:+917033399183"
              className="bg-white text-red-600 font-heading font-bold px-6 py-2.5 rounded-lg hover:bg-red-50 transition-all text-sm whitespace-nowrap flex items-center gap-2 shadow"
            >
              <PhoneCall className="w-4 h-4" />
              Call +91 7033399183
            </a>
          </div>
        </div>
      </div>

      {/* 3. QUICK CONSULTATION BOOKING FORM */}
      <ConsultationBookingSection />

      {/* 4. ABOUT LEADERSHIP & TEAM */}
      <TeamSection />

      {/* 5. SERVICES GRID */}
      <ServicesGrid />

      {/* 6. WHY CHOOSE US (DARK SLATE GRADIENT) */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 bg-red-600/20 text-red-400 text-xs font-bold font-heading px-4 py-2 rounded-full uppercase tracking-wide mb-4">
              <Star className="w-3.5 h-3.5" />
              Why Choose Us
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl mt-2">
              The ZAYA CODE HUB Difference
            </h2>
            <p className="text-slate-400 mt-3 max-w-xl mx-auto">
              Reliable product engineering with a human-first approach, backed by modern cloud and AI stacks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 text-center">
              <div className="w-14 h-14 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Dedicated Engineers</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Cross-functional product designers, full-stack developers, and AI specialists under one roof.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 text-center">
              <div className="w-14 h-14 bg-cyan-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cpu className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">AI-First Architecture</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Built with modern Next.js, React Native, Supabase, and intelligent automation from day one.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 text-center">
              <div className="w-14 h-14 bg-emerald-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Transparent Delivery</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Clear milestones, weekly demos, and clean maintainable codebases you fully own.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 text-center">
              <div className="w-14 h-14 bg-indigo-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-7 h-7 text-indigo-400" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">India &amp; Nepal Hubs</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Headquartered in Bengaluru with an active office in Lalitpur, serving clients globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. STATS BAND */}
      <section className="bg-red-600 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            <div className="stat-item">
              <div className="font-heading font-black text-4xl lg:text-5xl text-white">6+</div>
              <div className="text-red-200 text-sm mt-1">Flagship Products Live</div>
            </div>
            <div className="stat-item">
              <div className="font-heading font-black text-4xl lg:text-5xl text-white">50+</div>
              <div className="text-red-200 text-sm mt-1">AI Voice Languages</div>
            </div>
            <div className="stat-item">
              <div className="font-heading font-black text-4xl lg:text-5xl text-white">98%</div>
              <div className="text-red-200 text-sm mt-1">Client Satisfaction</div>
            </div>
            <div className="stat-item">
              <div className="font-heading font-black text-4xl lg:text-5xl text-white">24/7</div>
              <div className="text-red-200 text-sm mt-1">Support &amp; Learning Portal</div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. ENGINEERING PROCESS TIMELINE */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-tag mb-4">
              <GitBranch className="w-3.5 h-3.5" />
              How We Build
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white mt-3">
              From Idea to Production Launch
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
              A structured, transparent engineering workflow built for speed and long-term reliability.
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-red-200 via-red-500 to-red-200 dark:from-red-900 dark:via-red-500 dark:to-red-900" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center relative zaya-card">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-600/25 relative z-10">
                  <ClipboardList className="w-9 h-9 text-white" />
                </div>
                <div className="font-heading font-bold text-base text-slate-900 dark:text-white mb-2">
                  1. Discovery &amp; Scope
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Clear alignment on business goals, user journeys, technical stack, and timeline.
                </p>
              </div>

              <div className="text-center relative zaya-card">
                <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10">
                  <Compass className="w-9 h-9 text-white" />
                </div>
                <div className="font-heading font-bold text-base text-slate-900 dark:text-white mb-2">
                  2. UI/UX &amp; Architecture
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Interactive prototypes, database schema design, and scalable cloud blueprints.
                </p>
              </div>

              <div className="text-center relative zaya-card">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-600/25 relative z-10">
                  <Code2 className="w-9 h-9 text-white" />
                </div>
                <div className="font-heading font-bold text-base text-slate-900 dark:text-white mb-2">
                  3. Agile Engineering
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Clean, tested frontend, mobile, and API sprints with continuous preview builds.
                </p>
              </div>

              <div className="text-center relative zaya-card">
                <div className="w-20 h-20 bg-slate-800 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10">
                  <Rocket className="w-9 h-9 text-white" />
                </div>
                <div className="font-heading font-bold text-base text-slate-900 dark:text-white mb-2">
                  4. Launch &amp; Scale
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Production deployment, performance monitoring, and ongoing feature evolution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FLAGSHIP PRODUCTS SHOWCASE (TEMPLATE DEPARTMENTS 6-CARD GRID) */}
      <section id="products" className="section-padding bg-slate-50 dark:bg-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-tag mb-4">
              <LayoutGrid className="w-3.5 h-3.5" />
              Made By ZAYA
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white mt-3">
              Flagship Digital Products
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
              A growing suite of software products built around people — across AI, healthcare, education, public safety, and commerce.
            </p>
          </div>

          {/* Featured Spotlight Banner */}
          <article className="mb-10 grid overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl md:grid-cols-2">
            <div className="relative min-h-64 bg-gradient-to-br from-slate-900 via-slate-800 to-red-950/60 py-10 px-4 flex items-center justify-center">
              <AiZayaMobileMockup />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="text-xs font-bold font-heading uppercase tracking-widest text-red-600 dark:text-red-400">
                Featured Product · AI &amp; Productivity
              </p>
              <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                AI ZAYA
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Our flagship intelligent assistant featuring 50+ language voice interaction, study support, writing assistance, and Brain Game Assistant.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/ai-zaya" className="btn-primary text-sm py-2.5 px-5">
                  Explore AI ZAYA <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/portfolio" className="btn-outline-dark text-sm py-2.5 px-5">
                  Full Portfolio
                </Link>
              </div>
            </div>
          </article>

          {/* 6-Card Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((prod) =>
              prod.featured ? (
                <Link
                  key={prod.id}
                  href={prod.href}
                  className={`dept-card bg-gradient-to-br ${prod.gradient} text-white p-7 shadow-lg block`}
                >
                  <prod.icon className="w-10 h-10 mb-4 opacity-90 text-red-200" />
                  <h3 className="font-heading font-bold text-xl mb-2">{prod.name}</h3>
                  <p className="text-red-100/90 text-sm leading-relaxed">{prod.shortDesc}</p>
                  <div className="mt-4 text-xs text-red-200 font-semibold font-heading">
                    {prod.meta} →
                  </div>
                </Link>
              ) : (
                <Link
                  key={prod.id}
                  href={prod.href}
                  className="dept-card bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 p-7 shadow-sm hover:shadow-xl block"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${prod.iconBg}`}>
                    <prod.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-2">
                    {prod.name}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {prod.shortDesc}
                  </p>
                  <div className="mt-4 text-xs text-red-600 dark:text-red-400 font-semibold font-heading">
                    {prod.meta} →
                  </div>
                </Link>
              )
            )}
          </div>

          <div className="text-center mt-10">
            <Link href="/portfolio" className="btn-outline-dark">
              View All Products &amp; Case Studies
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS SLIDER */}
      <TestimonialsSection />

      {/* 11. MAGAZINE & INSIGHTS */}
      <section id="magazine" className="section-padding bg-slate-50 dark:bg-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-tag mb-4">
              <Rss className="w-3.5 h-3.5" />
              ZAYA Magazine
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white mt-3">
              Engineering &amp; Product Insights
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
              Articles, tutorials, and company updates from our engineering and product teams.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {magazineHighlights.map((post) => (
              <article key={post.title} className="blog-card flex flex-col justify-between">
                <div>
                  <div className={`h-44 bg-gradient-to-br ${post.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                      <Code2 className="w-20 h-20 text-white" />
                    </div>
                    <div className="absolute top-3 left-3 bg-white/20 backdrop-blur text-white text-xs font-semibold px-3 py-1 rounded-full font-heading">
                      {post.tag}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-xs text-slate-400 mb-2 flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </div>
                    <h3 className="font-heading font-semibold text-lg text-slate-900 dark:text-white mb-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href="/magazine"
                    className="text-red-600 dark:text-red-400 text-sm font-semibold font-heading inline-flex items-center gap-1.5 hover:gap-2.5 transition-all"
                  >
                    Read in Magazine <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/magazine" className="btn-outline-dark">
              <BookOpen className="w-5 h-5" />
              Explore ZAYA Magazine
            </Link>
          </div>
        </div>
      </section>

      {/* 12. FAQ ACCORDION */}
      <FaqSection />

      {/* 13. CAREERS & INTERNSHIPS CTA */}
      <section
        className="section-padding text-white"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #dc2626 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-400/30 text-red-300 text-xs font-bold font-heading px-4 py-2 rounded-full uppercase tracking-wide mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Careers &amp; Internships
          </div>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-5 leading-tight">
            Launch Your Tech Career at ZAYA CODE HUB
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
            Gain hands-on experience building real-world digital products in Web Development, Mobile Apps, UI/UX Design, and AI. Receive verifiable certificates and 1-on-1 mentorship.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/careers" className="btn-primary text-base py-3.5 px-8">
              View Open Internships <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/placement-prep" className="btn-outline text-base py-3.5 px-8">
              Placement Preparation
            </Link>
          </div>
        </div>
      </section>

      {/* 14. NEWSLETTER */}
      <NewsletterSection />

      {/* 15. CONTACT CARDS SECTION */}
      <section id="contact" className="section-padding bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-tag mb-4">
              <MapPin className="w-3.5 h-3.5" />
              Contact Us
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white mt-3">
              Get In Touch
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3">
              We&apos;re here to answer your project, partnership, and career questions.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="zaya-card text-center">
              <div className="w-14 h-14 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <PhoneCall className="w-7 h-7 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="font-heading font-semibold text-base text-slate-900 dark:text-white mb-2">
                Direct Phone &amp; WhatsApp
              </h3>
              <a href="tel:+917033399183" className="text-red-600 dark:text-red-400 font-bold text-lg font-heading">
                +91 7033399183
              </a>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                General: zayacodehub@gmail.com
              </p>
            </div>

            <div className="zaya-card text-center">
              <div className="w-14 h-14 bg-cyan-100 dark:bg-cyan-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-cyan-600 dark:text-cyan-400" />
              </div>
              <h3 className="font-heading font-semibold text-base text-slate-900 dark:text-white mb-2">
                100% Remote Operations
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Distributed teams in <strong>Bengaluru, India</strong> &amp; <strong>Lalitpur, Nepal</strong>
                <br />
                <span className="text-xs text-slate-500 dark:text-slate-400">Online-first delivery · No physical walk-in office</span>
              </p>
              <Link href="/contact" className="text-blue-600 dark:text-blue-400 text-sm font-medium mt-2 inline-block">
                Contact &amp; Map →
              </Link>
            </div>

            <div className="zaya-card text-center">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="font-heading font-semibold text-base text-slate-900 dark:text-white mb-2">
                Working Hours
              </h3>
              <div className="text-slate-600 dark:text-slate-300 text-sm space-y-1">
                <div>
                  Monday – Friday: <strong>9:00 AM – 6:30 PM</strong>
                </div>
                <div>
                  Saturday: <strong>10:00 AM – 4:00 PM</strong>
                </div>
                <div>
                  HR &amp; Careers: <strong className="text-red-600 dark:text-red-400">hr@zayacodehub.in</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
