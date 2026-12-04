import React from 'react';
import { Clock, CheckCircle2, ArrowRight, UserPlus } from 'lucide-react';
import ContinuousSlider from './ContinuousSlider';
import { formatINR } from '../utils/format';

export default function CourseAutoSlider({
  courses,
  onOpenSyllabus,
  onJoinCourse,
  onExploreAll,
}) {
  return (
    <ContinuousSlider
      items={courses}
      direction="ltr"
      speed={0.85}
      cardClassName="w-[295px] sm:w-[315px] lg:w-[300px]"
      headerLeft={
        <div>
          <span
            className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full"
            style={{ backgroundColor: 'var(--color-accent-soft)', color: 'var(--color-accent)' }}
          >
            Popular Courses 2026–27
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] dark:text-white mt-2.5">
            Programs Built for Board &{' '}
            <span className="font-serif italic font-semibold" style={{ color: 'var(--color-accent)' }}>
              Entrance Excellence
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#334155] dark:text-slate-400 mt-1.5 max-w-2xl">
            Continuous left-to-right showcase across all 8 JEE, NEET, MHT-CET, Board, Repeater & Olympiad programs.
          </p>
        </div>
      }
      headerRightExtra={
        <button
          onClick={onExploreAll}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          All Courses <ArrowRight className="w-4 h-4" />
        </button>
      }
      renderItem={(course) => (
        <div className="h-full group rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 shadow-sm hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300 flex flex-col justify-between overflow-hidden">
          <div>
            {/* Dark Gradient Card Header */}
            <div
              className="p-5 text-white relative overflow-hidden"
              style={{
                background:
                  'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 55%, var(--color-accent) 135%)',
              }}
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />
              <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/15 border border-white/20 text-amber-300 truncate">
                  {course.category}
                </span>
                <span className="font-mono px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-950/40 border border-white/15 text-white shrink-0">
                  {course.batchCode}
                </span>
              </div>
              <h3 className="font-display text-base font-bold text-white leading-snug min-h-[2.75rem] relative z-10">
                {course.title}
              </h3>
              <p className="text-[11px] text-slate-200/90 mt-1.5 truncate relative z-10">
                {course.eligibility}
              </p>
            </div>

            {/* Body */}
            <div className="p-5 space-y-3.5">
              <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E2E8F0] dark:border-slate-700/60 flex items-center justify-between gap-2 text-[11px]">
                <span className="flex items-center gap-1.5 text-[#334155] dark:text-slate-300 truncate">
                  <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                  <span className="truncate">{course.timing.split('(')[0].trim()}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 font-bold text-[10px] shrink-0 tabular-nums">
                  {course.seatsLeft} Seats
                </span>
              </div>

              <ul className="space-y-2">
                {course.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-[#334155] dark:text-slate-300 leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 py-4 bg-[#F8FAFC] dark:bg-slate-900/60 border-t border-[#E2E8F0] dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Annual Fee
                </div>
                <div className="font-display text-lg font-bold text-[#0B132B] dark:text-white tabular-nums">
                  {formatINR(course.totalFee)}
                </div>
              </div>
              <button
                onClick={() => onOpenSyllabus(course)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800 text-[#334155] dark:text-slate-200 hover:bg-slate-100 transition"
              >
                Syllabus
              </button>
            </div>

            <button
              onClick={() => onJoinCourse(course)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95 active:scale-[0.98] transition"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              <UserPlus className="w-4 h-4" />
              Join Course
            </button>
          </div>
        </div>
      )}
    />
  );
}
