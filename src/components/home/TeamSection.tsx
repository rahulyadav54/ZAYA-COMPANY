import Image from 'next/image';
import Link from 'next/link';
import { Award, Check, CalendarPlus, ArrowRight, UserCheck } from 'lucide-react';

const teamMembers = [
  { name: 'Rahul Kumar Yadav', role: 'CEO & Founder', image: '/Teams/Rahul Kumar Yadav.png' },
  { name: 'Shivshankar Kr Jaysawal', role: 'Co-Founder', image: '/Teams/Shivshankar Kr Jaysawal.jpeg' },
  { name: 'Rohith P', role: 'Chief Technology Officer', image: '/Teams/Rohith p .jpeg' },
  { name: 'Akash Adhikari', role: 'Human Resources', image: '/Teams/Akash Adhikari.jpeg' },
  { name: 'Sujan Khatri', role: 'Operations Manager', image: '/Teams/Sujan Khatri.jpeg' },
  { name: 'Aditya Chaurasiya', role: 'Marketing', image: '/Teams/Aditya Chaurasiya.jpg' },
];

const highlights = [
  '100% remote-first company with distributed teams in Bengaluru & Lalitpur (no physical walk-in office)',
  'Full-stack web, mobile, cloud, and multilingual AI engineering with weekly live video demos',
  '6+ proprietary digital products live across healthcare, education & commerce',
  'Structured remote internship & placement prep ecosystem with QR-verifiable certificates',
];

export default function TeamSection() {
  return (
    <section id="about" className="section-padding bg-slate-50 dark:bg-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Leadership Spotlight (Template About Layout) */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left: CEO Portrait Card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-red-600 to-slate-800 rounded-3xl p-1 shadow-2xl max-w-md mx-auto lg:mx-0">
              <div className="bg-white dark:bg-slate-900 rounded-[22px] p-6 sm:p-8 text-center">
                <div className="relative w-full aspect-[4/3.6] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <Image
                    src="/Teams/Rahul Kumar Yadav.png"
                    alt="Rahul Kumar Yadav - CEO & Founder of ZAYA CODE HUB"
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-5">
                  <div className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                    Rahul Kumar Yadav
                  </div>
                  <div className="text-red-600 dark:text-red-400 font-semibold text-sm mt-0.5">
                    CEO &amp; Founder, ZAYA CODE HUB
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="hidden sm:block absolute -bottom-5 right-4 lg:-right-2 bg-white dark:bg-slate-800 rounded-xl p-4 shadow-xl border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 dark:bg-red-900/40 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                    India &amp; Nepal
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Cross-Border Engineering
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Story, Stats & Highlights */}
          <div>
            <span className="section-tag mb-4">
              <UserCheck className="w-3.5 h-3.5" />
              About ZAYA CODE HUB
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white mt-3 mb-5">
              Building Reliable Software &amp; Empowering Tech Talent
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              ZAYA CODE HUB is a 100% remote-first IT and software engineering company connecting distributed talent across Bengaluru, India, and Lalitpur, Nepal. Operating fully online without a physical walk-in office allows us to move faster, stay transparent with weekly video demos and live staging links, and mentor engineers anywhere.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/70 dark:border-slate-700">
                <div className="font-heading font-bold text-2xl text-red-600 dark:text-red-400">6+</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Flagship Products</div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/70 dark:border-slate-700">
                <div className="font-heading font-bold text-2xl text-red-600 dark:text-red-400">50+</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">AI Voice Languages</div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/70 dark:border-slate-700">
                <div className="font-heading font-bold text-2xl text-red-600 dark:text-red-400">2 Hubs</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Bengaluru &amp; Lalitpur</div>
              </div>
              <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/70 dark:border-slate-700">
                <div className="font-heading font-bold text-2xl text-red-600 dark:text-red-400">100%</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">Verifiable Credentials</div>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-red-100 dark:bg-red-900/40 rounded-full flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                  </div>
                  <span className="text-slate-700 dark:text-slate-300 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/ceo/rahul-kumar-yadav" className="btn-primary-dark">
                <CalendarPlus className="w-4 h-4" />
                Meet Our CEO
              </Link>
              <Link href="/about" className="btn-outline-dark">
                About Company
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Full Leadership & Engineering Team Grid */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-700">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 dark:text-red-400 font-heading">
                Leadership &amp; Core Team
              </p>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">
                Meet the People Behind ZAYA CODE HUB
              </h3>
            </div>
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-sm font-semibold font-heading text-red-600 dark:text-red-400 hover:underline"
            >
              Join our growing team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <li
                key={member.name}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-red-300 dark:hover:border-red-700 transition-all"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                  <Image src={member.image} alt={member.name} fill sizes="64px" className="object-cover" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-slate-900 dark:text-white">{member.name}</h4>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
