import React, { useState } from 'react';
import {
  GraduationCap,
  Star,
  Award,
  Compass,
  CalendarCheck,
  Sparkles,
  BookOpen,
  Quote,
} from 'lucide-react';
import SmartImage from './SmartImage';
import ContinuousSlider from './ContinuousSlider';
import { FACULTY, COURSES } from '../data/mockData';
import { formatINR } from '../utils/format';

const CLASS_OPTIONS = ['Std 8–10', 'Std 11', 'Std 12', 'Repeater'];
const GOAL_OPTIONS = [
  { label: 'JEE Main & Adv', courseId: 'crs-jee-main-adv' },
  { label: 'NEET UG Medical', courseId: 'crs-neet-ug' },
  { label: 'MHT-CET', courseId: 'crs-mht-cet' },
  { label: 'Boards / Olympiad', courseId: 'crs-10-board-ranker' },
];

export default function FacultyAndFinderSection({ onOpenDemo, onOpenSyllabus }) {
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [selectedClass, setSelectedClass] = useState('Std 11');
  const [selectedGoal, setSelectedGoal] = useState('JEE Main & Adv');

  const subjects = ['All', 'Physics', 'Chemistry', 'Mathematics', 'Biology'];
  const filteredFaculty =
    subjectFilter === 'All'
      ? FACULTY
      : FACULTY.filter((f) => f.subject === subjectFilter);

  const resolveRecommendedCourse = () => {
    if (selectedClass === 'Repeater') return COURSES.find((c) => c.id === 'crs-repeater-pro') || COURSES[0];
    if (selectedClass === 'Std 8–10') {
      return selectedGoal === 'Boards / Olympiad'
        ? COURSES.find((c) => c.id === 'crs-10-board-ranker') || COURSES[4]
        : COURSES.find((c) => c.id === 'crs-foundation') || COURSES[4];
    }
    const goalObj = GOAL_OPTIONS.find((g) => g.label === selectedGoal);
    return COURSES.find((c) => c.id === goalObj?.courseId) || COURSES[0];
  };

  const recommended = resolveRecommendedCourse();

  return (
    <div className="space-y-16">
      {/* 1. INTERACTIVE SMART BATCH & MENTOR FINDER */}
      <div
        className="rounded-3xl text-white p-6 sm:p-9 shadow-2xl border border-white/10 overflow-hidden relative"
        style={{
          background:
            'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 55%, var(--color-accent) 135%)',
        }}
      >
        <div className="absolute -right-14 -top-14 w-56 h-56 rounded-full bg-white/5 pointer-events-none" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/20 text-amber-300">
              <Compass className="w-3.5 h-3.5" /> Interactive Academic Track Finder
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              Find Your Ideal Batch &{' '}
              <span className="font-serif italic font-semibold text-amber-300">
                Faculty Mentor
              </span>{' '}
              in 2 Clicks
            </h2>

            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold text-slate-300 mb-2">1. Select Current Class</div>
                <div className="flex flex-wrap gap-2">
                  {CLASS_OPTIONS.map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      onClick={() => setSelectedClass(cls)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                        selectedClass === cls
                          ? 'bg-white text-[#0B132B] shadow-md'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20 border border-white/15'
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-300 mb-2">2. Select Target Exam Goal</div>
                <div className="flex flex-wrap gap-2">
                  {GOAL_OPTIONS.map((g) => (
                    <button
                      key={g.label}
                      type="button"
                      onClick={() => setSelectedGoal(g.label)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                        selectedGoal === g.label
                          ? 'bg-amber-400 text-slate-950 shadow-md'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20 border border-white/15'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <Sparkles className="w-4 h-4" /> Recommended Match
                </span>
                <span className="font-mono px-2.5 py-1 rounded-lg text-xs font-bold bg-white/15 text-white">
                  {recommended.batchCode}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-white">{recommended.title}</h3>
                <p className="text-xs text-slate-200 mt-1">
                  Faculty: <strong>{recommended.faculty}</strong>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-950/40 border border-white/10 text-xs tabular-nums">
                <div>
                  <span className="text-slate-400 block">Schedule</span>
                  <span className="font-semibold text-white">{recommended.timing.split('(')[0].trim()}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Program Fee (Before ASAT)</span>
                  <span className="font-bold text-amber-300">{formatINR(recommended.totalFee)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  onClick={() => onOpenDemo(recommended.id)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-600 text-white transition shadow-md"
                >
                  <CalendarCheck className="w-4 h-4" /> Book Demo for This Batch
                </button>
                <button
                  onClick={() => onOpenSyllabus(recommended)}
                  className="py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-white/15 hover:bg-white/25 border border-white/20 text-white transition"
                >
                  View Syllabus
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. EXPERT FACULTY CONTINUOUS LEFT-TO-RIGHT AUTO-SLIDER */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {subjects.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSubjectFilter(sub)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                subjectFilter === sub
                  ? 'text-white border-transparent shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-[#E2E8F0] dark:border-slate-700 text-[#334155] dark:text-slate-300 hover:bg-slate-50'
              }`}
              style={subjectFilter === sub ? { backgroundColor: 'var(--color-primary)' } : undefined}
            >
              {sub === 'All' ? 'All Subjects' : sub}
            </button>
          ))}
        </div>

        <ContinuousSlider
          key={subjectFilter}
          items={filteredFaculty}
          direction="ltr"
          speed={0.8}
          cardClassName="w-[310px] sm:w-[345px]"
          headerLeft={
            <div>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full"
                style={{ backgroundColor: 'var(--color-trust-soft)', color: 'var(--color-trust)' }}
              >
                <GraduationCap className="w-3.5 h-3.5" /> IIT, IISER & Ph.D. Faculty Mentors
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] dark:text-white mt-2">
                Learn Directly From{' '}
                <span className="font-serif italic font-semibold" style={{ color: 'var(--color-accent)' }}>
                  Subject Masters
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#334155] dark:text-slate-400 mt-1 max-w-2xl">
                Continuous rotating showcase of our senior professors mentoring IIT-JEE, NEET & Board rankers.
              </p>
            </div>
          }
          renderItem={(f) => (
            <div className="h-full group rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 shadow-sm hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div>
                <div
                  className="p-5 text-white relative overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 65%, var(--color-accent) 140%)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3 relative z-10">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <SmartImage
                        src={f.photo}
                        alt={f.name}
                        fallbackText={f.name}
                        fallbackSub={f.subject}
                        className="w-16 h-16 rounded-2xl object-cover object-top shrink-0 border-2 border-white/30 shadow-md"
                      />
                      <div className="min-w-0">
                        <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/15 text-amber-300 mb-1">
                          {f.subject}
                        </span>
                        <h3 className="font-display text-base font-bold text-white truncate">
                          {f.name}
                        </h3>
                        <p className="text-xs text-slate-200 truncate">{f.role}</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold tabular-nums shrink-0">
                      <Star className="w-3 h-3 fill-current" /> {f.rating}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3.5">
                  <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/70 border border-[#E2E8F0] dark:border-slate-700/60 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0B132B] dark:text-white">
                      <Award className="w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400" />
                      <span>{f.qualification}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#64748B] dark:text-slate-400 pt-1 tabular-nums">
                      <span>{f.experience}</span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">{f.mentoredCount}</span>
                    </div>
                  </div>

                  <div className="text-xs text-[#334155] dark:text-slate-300 flex items-start gap-2">
                    <BookOpen className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
                    <span>
                      <strong className="text-[#0B132B] dark:text-white">Core Mastery:</strong> {f.specialty}
                    </span>
                  </div>

                  <p className="text-xs italic text-[#64748B] dark:text-slate-400 flex items-start gap-2 leading-relaxed">
                    <Quote className="w-3.5 h-3.5 shrink-0 mt-0.5 text-blue-500" />
                    <span>&ldquo;{f.philosophy}&rdquo;</span>
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#F8FAFC] dark:bg-slate-900/60 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#64748B] truncate">
                  {f.batches}
                </span>
                <button
                  onClick={() => onOpenDemo()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white shrink-0 hover:opacity-95 transition"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  Book Demo Lecture
                </button>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}
