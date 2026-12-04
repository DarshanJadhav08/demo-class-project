import React from 'react';
import { Award, Target, Eye, Star, CheckCircle2 } from 'lucide-react';
import SmartImage from '../SmartImage';
import { HERO_VISUALS, INSTITUTE_STATS, FACULTY, ACHIEVEMENTS } from '../../data/mockData';

export default function AboutPage({ onOpenDemo, onExploreErp }) {
  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="bg-[#0F172A] text-white py-14 lg:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              About Sankalp Scholars Academy
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
              14+ Years of Shaping Disciplined Minds & Top Rankers
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Founded in 2012 in Pune by IIT Bombay alumnus Prof. Rajesh Sharma, Sankalp Scholars Academy combines small-batch conceptual teaching, weekly NTA-pattern testing, and complete digital transparency for parents.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onOpenDemo()}
                className="px-5 py-3 rounded-xl text-sm font-bold text-white shadow-md"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Book Free Demo Class
              </button>
              <button
                onClick={onExploreErp}
                className="px-5 py-3 rounded-xl text-sm font-bold bg-white/10 hover:bg-white/20 border border-white/20"
              >
                Explore Live ERP
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl h-[280px] sm:h-[340px]">
              <SmartImage
                src={HERO_VISUALS.mentorshipLab}
                alt="Sankalp Scholars Academy Mentorship"
                fallbackText="Sankalp Legacy"
                fallbackSub="Est. 2012 • Pune"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Band */}
      <section className="bg-white dark:bg-[#0D1322] border-b border-slate-200 dark:border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTITUTE_STATS.map((st) => (
            <div key={st.label} className="text-center sm:text-left">
              <div className="text-2xl sm:text-3xl font-extrabold tabular-nums" style={{ color: 'var(--color-accent)' }}>
                {st.value}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-1">{st.label}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{st.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission, Vision & Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-7 shadow-sm space-y-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Our Mission</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              To replace crowded rote-learning coaching with focused 36-scholar mentorship where every student builds rock-solid NCERT fundamentals, problem-solving stamina, and weekly measurable progress.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-7 shadow-sm space-y-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              <Eye className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Our Vision</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              To set Maharashtra’s gold standard for transparent, data-backed coaching—uniting IIT/Ph.D. faculty mentorship with live parent visibility into attendance, test analytics, and holistic growth.
            </p>
          </div>
        </div>

        {/* Milestones */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <Award className="w-6 h-6" style={{ color: 'var(--color-accent)' }} />
            Key Milestones & Academic Recognition
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.title}
                className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl font-extrabold tabular-nums" style={{ color: 'var(--color-accent)' }}>
                    {ach.metric}
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{ach.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                  {ach.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Senior Faculty */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-6">
            Senior Academic Faculty
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACULTY.map((f) => (
              <div
                key={f.name}
                className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div className="h-52 bg-slate-900">
                  <SmartImage
                    src={f.photo}
                    alt={f.name}
                    fallbackText={f.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white truncate">{f.name}</h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-400 text-xs font-bold tabular-nums shrink-0">
                      <Star className="w-3 h-3 fill-current" /> {f.rating}
                    </span>
                  </div>
                  <p className="text-xs font-semibold" style={{ color: 'var(--color-accent)' }}>{f.role}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{f.qualification}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <strong>Focus:</strong> {f.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
