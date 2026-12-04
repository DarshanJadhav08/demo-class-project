import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
  Sparkles,
  CalendarCheck,
  ArrowRight,
  Calculator,
  Trophy,
  Award,
  CheckCircle2,
} from 'lucide-react';
import SmartImage from './SmartImage';
import ContinuousSlider from './ContinuousSlider';

function splitHeadlineAccent(text) {
  const words = (text || '').trim().split(' ');
  if (words.length <= 3) return { lead: text, accent: '' };
  const cut = words.length - 2;
  return {
    lead: words.slice(0, cut).join(' '),
    accent: words.slice(cut).join(' '),
  };
}

export function FullPageHeroSlider({
  slides,
  t,
  onOpenDemo,
  onExploreErp,
  onOpenCalc,
}) {
  const [index, setIndex] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);

  useEffect(() => {
    if (manualPaused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [index, manualPaused, slides.length]);

  const current = slides[index] || slides[0];
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const { lead, accent } = splitHeadlineAccent(current.headline || t.hero.headline);

  return (
    <section
      className="relative w-full min-h-[480px] sm:min-h-[510px] lg:min-h-[535px] flex flex-col justify-center overflow-hidden bg-[#0B132B] text-white select-none"
    >
      {/* Full-Width Background Photography with Smooth Ken Burns Animation */}
      <div key={current.id} className="absolute inset-0 animate-slide-fade">
        <SmartImage
          src={current.image}
          alt={current.title}
          fallbackText="Aarambh Scholars Academy"
          fallbackSub={current.title}
          className="w-full h-full object-cover object-center animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B132B]/95 via-[#0B132B]/82 to-[#0B132B]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/92 via-transparent to-[#0B132B]/35" />
      </div>

      {/* Left & Right Vertical-Center Side Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="flex absolute left-2.5 sm:left-4 lg:left-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-950/60 hover:bg-white hover:text-[#0B132B] text-white items-center justify-center border border-white/25 backdrop-blur-md shadow-lg transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="flex absolute right-2.5 sm:right-4 lg:right-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-950/60 hover:bg-white hover:text-[#0B132B] text-white items-center justify-center border border-white/25 backdrop-blur-md shadow-lg transition"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Centered Content Container (with clear side inset for arrows and bottom space for dots) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-14 sm:px-16 lg:px-20 pt-6 pb-16 sm:pt-8 sm:pb-16 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div key={`copy-${current.id}`} className="lg:col-span-8 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2 animate-fade-up">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>{t.hero.pill}</span>
              </span>
              <span
                className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white shadow-sm"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                {current.tag}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[50px] xl:text-[56px] font-extrabold tracking-tight leading-[1.09] text-white drop-shadow-sm animate-fade-up-delay-1">
              {lead}{' '}
              {accent && (
                <span className="font-serif italic font-semibold text-amber-300 tracking-normal">
                  {accent}
                </span>
              )}
            </h1>

            <p className="text-base sm:text-lg lg:text-[19px] text-slate-100/95 leading-relaxed max-w-2xl font-normal animate-fade-up-delay-2">
              {current.subtitle || t.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 animate-fade-up-delay-2">
              <button
                onClick={() => onOpenDemo()}
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl font-bold text-sm text-white shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                <CalendarCheck className="w-4 h-4" />
                {t.hero.bookDemo}
              </button>
              <button
                onClick={onExploreErp}
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl font-bold text-sm bg-white text-[#0B132B] shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all"
              >
                {t.hero.exploreErp}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onOpenCalc}
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:py-3 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md transition"
              >
                <Calculator className="w-4 h-4 text-amber-300" />
                {t.hero.feeCalc}
              </button>
            </div>
          </div>

          {/* Frosted-Glass Executive Highlight Panel */}
          <div className="hidden lg:flex lg:col-span-4 flex-col items-end justify-center gap-3 animate-fade-up-delay-2">
            <div className="w-full max-w-[325px] p-5 rounded-2xl bg-slate-950/60 border border-white/15 backdrop-blur-xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
                  2025–26 Verified Track
                </span>
                <span className="font-mono text-[11px] text-slate-300">ISO 9001:2015</span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-3xl font-extrabold tabular-nums leading-none text-white">
                    98.6%
                  </div>
                  <div className="text-xs sm:text-sm text-slate-200 mt-1">Board Pass Rate (Std 10 & 12)</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-blue-500/20 border border-blue-400/30 text-blue-300 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-3xl font-extrabold tabular-nums leading-none text-white">
                    450+
                  </div>
                  <div className="text-xs sm:text-sm text-slate-200 mt-1">Top JEE, NEET & MHT-CET Ranks</div>
                </div>
              </div>

              <div className="pt-2.5 border-t border-white/10 flex items-center gap-2 text-xs text-emerald-300 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>36-Scholar Cap • Live Parent ERP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slide Indicator Pills */}
      <div className="absolute bottom-4 sm:bottom-5 inset-x-0 z-20 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/60 border border-white/15 backdrop-blur-xl shadow-lg">
            {slides.map((s, idx) => {
              const active = idx === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                    active
                      ? 'bg-white text-[#0B132B] shadow-sm'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">0{idx + 1}</span>
                  <span className="hidden md:inline">{s.tag}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setManualPaused((p) => !p)}
              className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-amber-300 transition"
              title={manualPaused ? 'Resume Auto-Slide' : 'Pause Auto-Slide'}
            >
              {manualPaused ? 'Paused' : 'Auto'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StudentAchieversSlider({ toppers, onVerify }) {
  return (
    <ContinuousSlider
      items={toppers}
      direction="ltr"
      speed={0.75}
      cardClassName="w-[275px] sm:w-[295px]"
      headerLeft={
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400">
            Verified Exam Results
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] dark:text-white mt-2">
            Top Rankers &{' '}
            <span className="font-serif italic font-semibold" style={{ color: 'var(--color-accent)' }}>
              Verified Exam Proof
            </span>
          </h2>
          <p className="text-sm text-[#334155] dark:text-slate-400 mt-1">
            Continuous showcase of All-India & Maharashtra state toppers mentored at Aarambh Scholars Academy.
          </p>
        </div>
      }
      renderItem={(student) => (
        <div className="h-full group rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 overflow-hidden shadow-sm hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="relative h-68 sm:h-72 bg-slate-900 overflow-hidden">
              <SmartImage
                src={student.photo}
                alt={student.name}
                fallbackText={student.name}
                fallbackSub={student.exam}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/45" />
              <span className="absolute top-3 left-3 font-mono px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-slate-950/75 text-white border border-white/20 backdrop-blur-xs tabular-nums">
                {student.rollCode}
              </span>
              <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-600 text-white">
                Verified {student.year}
              </span>
              <div className="absolute bottom-3 left-4 right-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  {student.exam}
                </div>
                <h3 className="font-display text-lg font-bold text-white">{student.name}</h3>
              </div>
            </div>

            <div className="p-4 space-y-2.5">
              <div
                className="font-display text-base font-bold tabular-nums"
                style={{ color: 'var(--color-accent)' }}
              >
                {student.rankProof}
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="font-mono text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                  {student.batch}
                </span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400 truncate max-w-[145px]">
                  {student.college}
                </span>
              </div>
            </div>
          </div>

          <div className="px-4 pb-4">
            <button
              onClick={() => onVerify(student)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/80 text-[#0B132B] dark:text-white group-hover:bg-[#0B132B] group-hover:text-white group-hover:border-transparent transition-all"
            >
              <BadgeCheck className="w-4 h-4 text-emerald-500" />
              Result Proof
              <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
          </div>
        </div>
      )}
    />
  );
}
