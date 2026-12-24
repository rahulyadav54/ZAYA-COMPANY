'use client';

import React, { useState } from 'react';
import {
  CalendarCheck,
  CalendarPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Mail,
  MessageSquare,
  Plus,
  Send,
} from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

export function ConsultationBookingSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = (formData.get('name') as string).trim();
    const email = (formData.get('email') as string).trim();
    const phone = (formData.get('phone') as string).trim();
    const date = (formData.get('date') as string).trim();
    const department = (formData.get('department') as string).trim();
    const notes = (formData.get('notes') as string).trim();

    const subject = `[Consultation] ${department} (${date})`;
    const message = `Phone: ${phone}\nPreferred Date: ${date}\nService: ${department}\nNotes: ${notes || 'N/A'}`;

    const { error } = await supabase.from('contact_messages').insert([
      { name, email, subject, message },
    ]);

    if (error) {
      setErrorMsg('Could not submit right now. Please try our Contact page or call +91 7033399183.');
    } else {
      setIsSuccess(true);
      form.reset();
      setTimeout(() => setIsSuccess(false), 6000);
    }

    setIsSubmitting(false);
  };

  return (
    <section id="consultation" className="section-padding bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-tag mb-4">
            <CalendarCheck className="w-3.5 h-3.5" />
            Book Consultation
          </span>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white mt-3">
            Schedule Your Project Discovery Call
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Quick, simple online booking. Our Bengaluru &amp; Lalitpur engineering leads confirm within 2 business hours.
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 sm:p-8 lg:p-12 shadow-2xl max-w-7xl mx-auto border border-slate-700/50">
          {isSuccess && (
            <div className="mb-6 flex items-center gap-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 px-4 py-3 text-emerald-200 text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>
                Consultation request received! Our team will reach out shortly to confirm your slot.
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-6 rounded-xl bg-red-500/15 border border-red-400/30 px-4 py-3 text-red-200 text-sm">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Full Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Your full name"
                className="bg-slate-700/80 border border-slate-600 text-white placeholder-slate-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="you@company.com"
                className="bg-slate-700/80 border border-slate-600 text-white placeholder-slate-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Phone / WhatsApp *</label>
              <input
                type="tel"
                name="phone"
                placeholder="+91 98000 00000"
                className="bg-slate-700/80 border border-slate-600 text-white placeholder-slate-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Preferred Date *</label>
              <input
                type="date"
                name="date"
                className="bg-slate-700/80 border border-slate-600 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Service / Department</label>
              <select
                name="department"
                className="bg-slate-700/80 border border-slate-600 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all"
              >
                <option>Web Platform &amp; SaaS</option>
                <option>Mobile App Development</option>
                <option>AI &amp; Automation (AI ZAYA)</option>
                <option>UI/UX Product Design</option>
                <option>School / Healthcare ERP</option>
                <option>Internships &amp; Training</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Project Brief</label>
              <input
                type="text"
                name="notes"
                placeholder="Briefly describe your goals or timeline"
                className="bg-slate-700/80 border border-slate-600 text-white placeholder-slate-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>

            <div className="md:col-span-2 lg:col-span-3 flex justify-center mt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary px-10 py-3.5 text-base disabled:opacity-60"
              >
                <CalendarPlus className="w-5 h-5" />
                {isSubmitting ? 'Submitting...' : 'Schedule Consultation'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      'ZAYA CODE HUB delivered our web platform ahead of schedule. Their engineering team in Bengaluru and Nepal communicated clearly at every milestone.',
    initials: 'AK',
    name: 'Arjun Kulkarni',
    role: 'Founder, FinEdge Systems',
    badgeBg: 'bg-blue-600',
  },
  {
    quote:
      'ZAYA School transformed how our teachers, parents, and administrators coordinate attendance, exams, and fee tracking across four dedicated panels.',
    initials: 'SP',
    name: 'Sunita Poudel',
    role: 'Principal, Valley Academy Lalitpur',
    badgeBg: 'bg-emerald-600',
  },
  {
    quote:
      'Integrating AI ZAYA voice and workflow automation saved our support team hours every week. Clean architecture and reliable uptime.',
    initials: 'RM',
    name: 'Rohan Mehta',
    role: 'Operations Lead, CarePlus',
    badgeBg: 'bg-indigo-600',
  },
  {
    quote:
      'My internship at ZAYA CODE HUB gave me real production experience on React and Supabase, plus a verifiable certificate that helped me land my first role.',
    initials: 'PT',
    name: 'Priya Thapa',
    role: 'Software Engineering Intern Alumni',
    badgeBg: 'bg-purple-600',
  },
  {
    quote:
      'From UI/UX wireframes to Android launch, their product thinking made complex healthcare booking feel effortless for our patients.',
    initials: 'DR',
    name: 'Dr. Deepak Raj',
    role: 'Clinical Director, NepCare Partner',
    badgeBg: 'bg-cyan-600',
  },
  {
    quote:
      'The placement preparation tests and coding challenges are structured like real technical interviews. Highly recommended for engineering students.',
    initials: 'NV',
    name: 'Nikhil Verma',
    role: 'B.Tech CSE, Bengaluru',
    badgeBg: 'bg-amber-600',
  },
];

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;
  const maxIndex = testimonials.length - visibleCount;

  const prev = () => setStartIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setStartIndex((i) => (i >= maxIndex ? 0 : i + 1));

  const visibleItems = testimonials.slice(startIndex, startIndex + visibleCount);

  return (
    <section className="section-padding bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-tag mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            Testimonials
          </span>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white mt-3">
            Trusted by Clients &amp; Learners
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Organizations, founders, and engineering students across India and Nepal share their experience with ZAYA CODE HUB.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <div key={item.name} className="testimonial-card flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4 text-amber-400 text-sm">★★★★★</div>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 ${item.badgeBg} rounded-full flex items-center justify-center font-heading font-bold text-white text-sm shrink-0`}
                >
                  {item.initials}
                </div>
                <div>
                  <div className="font-heading font-semibold text-sm text-slate-900 dark:text-white">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonials"
            className="w-10 h-10 rounded-full border-2 border-red-600 text-red-600 dark:border-red-400 dark:text-red-400 flex items-center justify-center hover:bg-red-600 hover:text-white dark:hover:bg-red-600 dark:hover:text-white transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setStartIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  startIndex === idx ? 'w-7 bg-red-600' : 'w-2.5 bg-slate-300 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonials"
            className="w-10 h-10 rounded-full border-2 border-red-600 text-red-600 dark:border-red-400 dark:text-red-400 flex items-center justify-center hover:bg-red-600 hover:text-white dark:hover:bg-red-600 dark:hover:text-white transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: 'What software services does ZAYA CODE HUB provide?',
    a: 'We deliver custom web applications, mobile apps (Android & cross-platform), AI & voice automation, UI/UX product design, cloud integrations, and dedicated business software such as School ERP and Healthcare platforms.',
  },
  {
    q: 'How does ZAYA CODE HUB operate without a physical office?',
    a: 'ZAYA CODE HUB is a 100% remote-first digital engineering company with distributed teams across Bengaluru, India and Lalitpur, Nepal. We do not maintain a physical walk-in office — instead, we build trust through live video discovery calls, weekly sprint demos, shared staging environments, clear milestone contracts, and QR-verifiable digital credentials.',
  },
  {
    q: 'How can I start a project or get an estimate?',
    a: 'You can schedule a discovery call using the Consultation Booking form above, visit our Contact page, or email zayacodehub@gmail.com. We respond within 2 business hours.',
  },
  {
    q: 'How do internships and verifiable certificates work?',
    a: 'Students can apply through our Careers page. Interns work on real-world modules, complete assessments and coding tasks in the Intern Portal, and receive QR-verifiable certificates and ID cards validated at /verify.',
  },
  {
    q: 'Can we license or customize your existing products like ZAYA School or NepCare?',
    a: 'Yes! Our flagship products — including AI ZAYA, NepCare, ZAYA School, ZAYA Learn, SurakshaNep, and ZAYAMART — can be deployed or tailored to your organization’s branding and workflows.',
  },
  {
    q: 'Do you offer ongoing maintenance and post-launch support?',
    a: 'Yes, every custom build includes post-launch monitoring, security updates, performance tuning, and optional SLA-backed support retainers.',
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="section-padding bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-tag mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            FAQ
          </span>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white mt-3">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3">
            Everything you need to know about our software engineering, products, and internship programs.
          </p>
        </div>

        <div className="space-y-0">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-5 flex items-center justify-between text-left font-heading font-semibold text-base text-slate-900 dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <span>{item.q}</span>
                  <Plus
                    className={`w-5 h-5 text-red-600 dark:text-red-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 text-slate-600 dark:text-slate-400 text-sm leading-relaxed ${
                    isOpen ? 'max-h-48 pb-5' : 'max-h-0'
                  }`}
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <section className="py-16 bg-red-50 dark:bg-slate-800/70">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Mail className="w-6 h-6 text-white" />
        </div>
        <h3 className="font-heading font-bold text-2xl lg:text-3xl text-slate-900 dark:text-white mb-3">
          Subscribe to ZAYA Tech &amp; Product Updates
        </h3>
        <p className="text-slate-600 dark:text-slate-300 mb-6 text-sm sm:text-base">
          Receive product releases, engineering insights, placement prep alerts, and internship openings directly in your inbox.
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-5 py-3 text-sm font-medium">
            <CheckCircle2 className="w-4 h-4" />
            Thanks for subscribing! We&apos;ll keep you updated.
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 border border-slate-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white bg-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all"
            />
            <button type="submit" className="btn-primary whitespace-nowrap py-3 px-6 text-sm">
              <Send className="w-4 h-4" />
              Subscribe
            </button>
          </form>
        )}
        <p className="text-xs text-slate-400 mt-3">No spam, ever. Unsubscribe at any time.</p>
      </div>
    </section>
  );
}
