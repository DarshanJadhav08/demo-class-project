import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Trophy,
  GraduationCap,
  Users,
  Send,
  Building2,
  BadgeCheck,
  CheckCircle2,
  Sparkles,
  User,
  Phone,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  HERO_SLIDES,
  COURSES,
  TOPPERS,
  PARENT_TESTIMONIALS,
} from '../../data/mockData';
import { FullPageHeroSlider, StudentAchieversSlider } from '../StudentSlider';
import CourseAutoSlider from '../CourseAutoSlider';
import FacultyAndFinderSection from '../FacultyAndFinderSection';
import ContinuousSlider from '../ContinuousSlider';
import AnimatedCounter from '../AnimatedCounter';
import ScrollReveal from '../ScrollReveal';
import { WhatsAppIcon, buildWhatsAppEnquiryUrl } from '../WhatsAppButton';
import { Star, Quote } from 'lucide-react';

const INTERACTIVE_METRICS = [
  {
    id: 'board-pass',
    target: 98.6,
    decimals: 1,
    suffix: '%',
    ringPct: 98.6,
    badge: '2025 Verified',
    label: 'Board Pass Rate',
    pillar: 'Experienced Faculty',
    icon: Trophy,
    color: '#059669',
    gradient: 'from-emerald-500 to-teal-600',
    spotlightTitle: '98.6% Distinction & Board Excellence Led by Permanent IIT & Ph.D. Mentors',
    highlights: [
      '100% Concept Coverage (NCERT + State Board)',
      'Dedicated Paper-Presentation & Derivation Clinics',
      '16+ Years Senior HOD Faculty Oversight',
    ],
    proofStats: [
      { value: '100 / 100', label: 'Highest HSC Math' },
      { value: '16+ Yrs', label: 'Avg. HOD Experience' },
    ],
    ctaLabel: 'Meet Subject Masters',
    ctaTarget: '/about',
  },
  {
    id: 'top-selections',
    target: 450,
    decimals: 0,
    suffix: '+',
    ringPct: 92,
    badge: 'AIR & State Toppers',
    label: 'Top Selections',
    pillar: 'Weekly NTA Testing',
    icon: GraduationCap,
    color: '#1D4ED8',
    gradient: 'from-blue-600 to-indigo-700',
    spotlightTitle: '450+ JEE, NEET & MHT-CET Selections Powered by Weekly CBT Analytics',
    highlights: [
      '60-Terminal NTA-Simulated CBT Computer Lab',
      'Question-Level Accuracy & Time Telemetry',
      'AIR 245 (JEE Adv) • 688/720 (NEET) • 99.84%ile (CET)',
    ],
    proofStats: [
      { value: 'AIR 245', label: 'JEE Advanced Top Rank' },
      { value: '688 / 720', label: 'NEET UG Medical Score' },
    ],
    ctaLabel: 'Inspect Verified Results',
    ctaTarget: '/results',
  },
  {
    id: 'alumni-rankers',
    target: 1800,
    decimals: 0,
    suffix: '+',
    ringPct: 95,
    badge: 'Est. 2012 Legacy',
    label: 'Alumni Rankers',
    pillar: '24x7 Doubt Resolution',
    icon: Award,
    color: '#D97706',
    gradient: 'from-amber-500 to-orange-600',
    spotlightTitle: '1,800+ Alumni Across IITs, NITs, AIIMS & COEP Backed by 24x7 Doubt Support',
    highlights: [
      'On-Campus Doubt Fellows (7:00 AM – 9:00 PM)',
      '24x7 Digital Doubt Thread & Video Solutions in ERP',
      'Zero Backlogs Before Moving to Next Chapter',
    ],
    proofStats: [
      { value: '< 18 Min', label: 'Avg. Doubt Turnaround' },
      { value: '14+ Yrs', label: 'Pune Academic Trust' },
    ],
    ctaLabel: 'Explore Support Ecosystem',
    ctaTarget: '/courses',
  },
  {
    id: 'batch-ratio',
    target: 36,
    decimals: 0,
    suffix: ':1',
    ringPct: 88,
    badge: 'Strict Batch Cap',
    label: 'Small Batch Attention',
    pillar: 'Personal Mentorship',
    icon: Users,
    color: '#0B132B',
    gradient: 'from-slate-700 to-[#1D4ED8]',
    spotlightTitle: 'Strict 36-Scholar Batch Cap for Individual Attention & Parent Transparency',
    highlights: [
      '1-on-1 Bi-Weekly Performance Audits with Mentors',
      'Instant WhatsApp Attendance & Score Alerts',
      'Scheduled 15-Min PTM Progress Reviews',
    ],
    proofStats: [
      { value: 'Max 36', label: 'Students Per Classroom' },
      { value: 'Bi-Weekly', label: '1-on-1 PTM Audits' },
    ],
    ctaLabel: 'Find Your Ideal Batch',
    ctaTarget: 'demo',
  },
];

export default function HomePage({
  t,
  onExploreErp,
  onOpenDemo,
  onOpenCalc,
  onOpenSyllabus,
  onVerifyTopper,
  onAddLead,
  showToast,
}) {
  const navigate = useNavigate();
  const [activeMetricId, setActiveMetricId] = useState(INTERACTIVE_METRICS[0].id);

  const [quickInquiry, setQuickInquiry] = useState({
    name: '',
    phone: '',
    center: 'FC Road Flagship Campus',
    courseId: COURSES[0].id,
    notes: '',
  });

  const activeMetric =
    INTERACTIVE_METRICS.find((m) => m.id === activeMetricId) || INTERACTIVE_METRICS[0];

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    const course = COURSES.find((c) => c.id === quickInquiry.courseId) || COURSES[0];
    onAddLead({
      name: quickInquiry.name,
      phone: quickInquiry.phone,
      parentName: 'Website Quick Callback',
      courseInterest: course.title,
      batchCode: course.batchCode,
      feeEstimate: course.totalFee,
      source: 'Home Quick Inquiry',
      stage: 'New Inquiry',
      notes: `${quickInquiry.center} — ${quickInquiry.notes || 'Requested free demo & brochure callback.'}`,
    });
    setQuickInquiry({
      name: '',
      phone: '',
      center: 'FC Road Flagship Campus',
      courseId: COURSES[0].id,
      notes: '',
    });
    showToast('Free Demo / Callback booked! Synced to Admin Admission CRM.');
  };

  return (
    <div className="animate-fade-up">
      {/* 1. FULL-PAGE BACKGROUND HERO SLIDER */}
      <FullPageHeroSlider
        slides={HERO_SLIDES}
        t={t}
        onOpenDemo={onOpenDemo}
        onExploreErp={onExploreErp}
        onOpenCalc={onOpenCalc}
      />

      {/* 2. CLEAN & PROFESSIONAL MILESTONE COUNTING STRIP */}
      <section className="relative z-20 bg-[#F8FAFC] dark:bg-[#090D16] py-8 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 shadow-md overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] dark:divide-slate-800">
            {INTERACTIVE_METRICS.map((stat) => {
              const Icon = stat.icon;
              const isActive = stat.id === activeMetricId;
              return (
                <button
                  key={stat.id}
                  type="button"
                  onClick={() => {
                    setActiveMetricId(stat.id);
                    if (stat.ctaTarget === 'demo') {
                      onOpenDemo();
                    } else {
                      navigate(stat.ctaTarget);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  onMouseEnter={() => setActiveMetricId(stat.id)}
                  className={`group relative text-left p-6 transition-colors duration-200 flex items-center gap-4 ${
                    isActive
                      ? 'bg-[#F8FAFC] dark:bg-slate-800/50'
                      : 'hover:bg-[#F8FAFC]/70 dark:hover:bg-slate-800/30'
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm transition-transform duration-200 group-hover:scale-105"
                    style={{ backgroundColor: stat.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0">
                    <div className="font-display text-3xl sm:text-[34px] font-extrabold text-[#0B132B] dark:text-white leading-none tabular-nums">
                      <AnimatedCounter
                        target={stat.target}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    </div>
                    <div className="text-sm font-bold text-[#0B132B] dark:text-slate-100 mt-1.5 truncate">
                      {stat.label}
                    </div>
                    <div className="text-xs font-medium text-[#64748B] dark:text-slate-400 mt-0.5 truncate">
                      {stat.pillar}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. POPULAR COURSES HORIZONTAL AUTO-SLIDER */}
      <section className="bg-white dark:bg-[#090D16] border-b border-[#E2E8F0] dark:border-slate-800 py-16 lg:py-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CourseAutoSlider
            courses={COURSES}
            onOpenSyllabus={onOpenSyllabus}
            onJoinCourse={(course) => onOpenDemo(course.id)}
            onExploreAll={() => {
              navigate('/courses');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </ScrollReveal>
      </section>

      {/* 4. TOP RANKERS PREVIEW SLIDER */}
      <section className="bg-[#EFF6FF] dark:bg-[#0D1322] border-b border-[#E2E8F0] dark:border-slate-800 py-16 lg:py-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StudentAchieversSlider toppers={TOPPERS} onVerify={onVerifyTopper} />
          <div className="mt-10 text-center">
            <button
              onClick={() => {
                navigate('/results');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              Explore Full Results Page & Selection Charts <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>
      </section>

      {/* 5. INTERACTIVE BATCH FINDER & AUTO-SCROLLING FACULTY SLIDER */}
      <section className="bg-white dark:bg-[#090D16] border-b border-[#E2E8F0] dark:border-slate-800 py-16 lg:py-20">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FacultyAndFinderSection
            onOpenDemo={onOpenDemo}
            onOpenSyllabus={onOpenSyllabus}
          />
        </ScrollReveal>
      </section>

      {/* 6. CONTINUOUS PARENT & SCHOLAR REVIEWS SLIDER */}
      <section className="bg-[#EFF6FF] dark:bg-[#0D1322] border-b border-[#E2E8F0] dark:border-slate-800 py-16">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContinuousSlider
            items={PARENT_TESTIMONIALS}
            direction="ltr"
            speed={0.7}
            cardClassName="w-[300px] sm:w-[340px]"
            headerLeft={
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                  Trusted by 1,800+ Families
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] dark:text-white mt-2">
                  Parent & Scholar{' '}
                  <span className="font-serif italic font-semibold" style={{ color: 'var(--color-accent)' }}>
                    Success Stories
                  </span>
                </h2>
              </div>
            }
            renderItem={(rev) => (
              <div className="h-full rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 p-6 shadow-sm hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                      style={{ backgroundColor: 'var(--color-accent-soft)', color: 'var(--color-accent)' }}
                    >
                      {rev.tag}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <Quote className="w-5 h-5 text-blue-500/60" />
                  <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="font-display font-bold text-sm text-[#0B132B] dark:text-white">
                    {rev.author}
                  </div>
                  <div className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-0.5">
                    {rev.relation}
                  </div>
                </div>
              </div>
            )}
          />
        </ScrollReveal>
      </section>

      {/* 6. EXPLORE ABOUT, CENTERS & QUICK CALLBACK STRIP */}
      <section className="bg-[#F8FAFC] dark:bg-[#0D1322] py-16">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
              <BadgeCheck className="w-3.5 h-3.5" /> 14+ Years • 3 Pune Study Centers
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] dark:text-white leading-snug">
              Visit FC Road, Kothrud & Viman Nagar Campuses or Explore Our{' '}
              <span className="font-serif italic font-semibold" style={{ color: 'var(--color-accent)' }}>
                14-Year Legacy
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed max-w-2xl">
              Discover our 60-terminal NTA CBT testing labs, 24x7 doubt resolution reading libraries, institute milestones, and live 4-role ERP platform on our dedicated routed pages.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => {
                  navigate('/about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95 transition"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                <Building2 className="w-4 h-4" /> Explore About & Centers Page
              </button>
              <button
                onClick={() => {
                  navigate('/courses');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800 text-[#0B132B] dark:text-white hover:bg-slate-50 transition"
              >
                Browse All Courses <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 shadow-xl overflow-hidden">
              <div
                className="px-6 py-5 text-white relative overflow-hidden"
                style={{
                  background:
                    'linear-gradient(135deg, #0B132B 0%, #172554 60%, var(--color-accent) 140%)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-amber-300">
                    <Sparkles className="w-3.5 h-3.5" /> Priority Admission Desk
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 border border-emerald-400/30 text-emerald-300">
                    15-Min Callback
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold mt-1.5">
                  Request Instant Admission Callback
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Reserve a 3-day free demo lecture & get ASAT scholarship details.
                </p>
              </div>

              <form onSubmit={handleQuickSubmit} className="p-6 space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1">
                    Student Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      required
                      value={quickInquiry.name}
                      onChange={(e) => setQuickInquiry({ ...quickInquiry, name: e.target.value })}
                      placeholder="e.g., Soham Deshmukh"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1">
                      Mobile / WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        required
                        type="tel"
                        value={quickInquiry.phone}
                        onChange={(e) => setQuickInquiry({ ...quickInquiry, phone: e.target.value })}
                        placeholder="+91 98230 XXXXX"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 tabular-nums focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1">
                      Preferred Center
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <select
                        value={quickInquiry.center}
                        onChange={(e) => setQuickInquiry({ ...quickInquiry, center: e.target.value })}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none focus:border-blue-500"
                      >
                        <option>FC Road Flagship Campus</option>
                        <option>Kothrud Academic Hub</option>
                        <option>Viman Nagar Study Center</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1">
                    Select Target Course
                  </label>
                  <select
                    value={quickInquiry.courseId}
                    onChange={(e) => setQuickInquiry({ ...quickInquiry, courseId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none focus:border-blue-500"
                  >
                    {COURSES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white shadow-lg hover:opacity-95 active:scale-[0.99] transition"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  >
                    <Send className="w-4 h-4" /> Book Free Demo
                  </button>
                  <a
                    href={buildWhatsAppEnquiryUrl({
                      studentName: quickInquiry.name,
                      courseTitle: (COURSES.find((c) => c.id === quickInquiry.courseId) || COURSES[0]).title,
                      center: quickInquiry.center,
                      phone: quickInquiry.phone,
                    })}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white bg-[#25D366] hover:bg-[#1EBE5B] shadow-lg active:scale-[0.99] transition"
                  >
                    <WhatsAppIcon className="w-4 h-4" /> WhatsApp Enquiry
                  </a>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B] dark:text-slate-400 pt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Direct sync to Admin Admission CRM • Zero spam</span>
                </div>
              </form>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
