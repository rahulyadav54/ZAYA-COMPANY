'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Cpu, GraduationCap, Globe, Palette, Smartphone, Monitor, Layers } from 'lucide-react';

const services = [
  {
    title: 'Web Platforms & SaaS',
    description: 'Fast, responsive websites, web applications, and cloud dashboards engineered for performance and scale.',
    icon: Globe,
    iconBg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600',
  },
  {
    title: 'Mobile Applications',
    description: 'Native-feel Android and cross-platform mobile apps shaped around the way your users actually work.',
    icon: Smartphone,
    iconBg: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 group-hover:bg-cyan-600',
  },
  {
    title: 'AI & Automation',
    description: 'Custom AI assistants, voice interfaces, and practical workflow automation that save hours every day.',
    icon: Cpu,
    iconBg: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 group-hover:bg-purple-600',
  },
  {
    title: 'UI/UX Product Design',
    description: 'User research, clean wireframes, and accessible interfaces that make complex tools effortless.',
    icon: Palette,
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600',
  },
  {
    title: 'Custom Business Software',
    description: 'Purpose-built ERP, school management, healthcare, and e-commerce platforms tailored to your operations.',
    icon: Monitor,
    iconBg: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500',
  },
  {
    title: 'Learning & Internships',
    description: 'Industry-ready coding practice, placement preparation, and hands-on mentorship with verifiable credentials.',
    icon: GraduationCap,
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600',
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="section-padding bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-tag mb-4">
            <Layers className="w-3.5 h-3.5" />
            Our Services
          </span>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white mt-3">
            Comprehensive Software &amp; AI Services
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            From initial discovery to production launch, we combine product strategy and full-stack engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.06, duration: 0.35 }}
              className="zaya-card group"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${service.iconBg}`}
              >
                <service.icon className="w-6 h-6 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-900 dark:text-white mb-2">
                {service.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                {service.description}
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 text-sm font-semibold font-heading hover:gap-2.5 transition-all"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
