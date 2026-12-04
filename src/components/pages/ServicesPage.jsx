import React, { useState } from 'react';
import {
  Search,
  Clock,
  Users,
  CheckCircle2,
  Calculator,
  Sparkles,
  BookOpen,
  CalendarCheck,
  Award,
} from 'lucide-react';
import { COURSES, ACADEMIC_SERVICES } from '../../data/mockData';
import { formatINR } from '../../utils/format';
import ScrollReveal from '../ScrollReveal';
import PageHeroBanner from '../PageHeroBanner';

export default function ServicesPage({ onOpenSyllabus, onOpenDemo, onOpenCalc }) {
  const [category, setCategory] = useState('All');
  const [feeBand, setFeeBand] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [search, setSearch] = useState('');

  const categories = ['All', ...new Set(COURSES.map((c) => c.category))];

  const filtered = COURSES.filter((c) => {
    const mCat = category === 'All' || c.category === category;
    const mFee =
      feeBand === 'All'
        ? true
        : feeBand === 'under30'
        ? c.totalFee < 30000
        : feeBand === '30to50'
        ? c.totalFee >= 30000 && c.totalFee <= 50000
        : c.totalFee > 50000;
    const mSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.batchCode.toLowerCase().includes(search.toLowerCase()) ||
      c.subjects.join(' ').toLowerCase().includes(search.toLowerCase());
    return mCat && mFee && mSearch;
  }).sort((a, b) => {
    if (sortBy === 'low') return a.totalFee - b.totalFee;
    if (sortBy === 'high') return b.totalFee - a.totalFee;
    return 0;
  });

  return (
    <div className="animate-fade-up">
      {/* Full-Width Background Hero Banner */}
      <PageHeroBanner
        bgImage="/images/hero-classroom.jpg"
        bgAlt="Aarambh Scholars Academy Smart Classroom"
        badgeIcon={BookOpen}
        badgeText="Courses & Academic Services"
        titleLead="Programs, Batches &"
        titleAccent="Support Ecosystem"
        subtitle="Filter by target exam, inspect full module syllabi, calculate merit scholarships up to 40%, and explore all 6 academy support services."
        actions={
          <>
            <button
              onClick={onOpenCalc}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-950 shadow-lg hover:-translate-y-0.5 transition"
              style={{ backgroundColor: '#F59E0B' }}
            >
              <Calculator className="w-4 h-4" /> Fee & Scholarship Calculator
            </button>
            <button
              onClick={() => onOpenDemo()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-md text-white transition"
            >
              <CalendarCheck className="w-4 h-4" /> Book Demo Lecture
            </button>
          </>
        }
        rightPanel={
          <div className="w-full lg:w-80 p-5 rounded-2xl bg-slate-950/60 border border-white/15 backdrop-blur-xl shadow-2xl space-y-3.5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-amber-300 border-b border-white/10 pb-2.5">
              2026–27 Batch Snapshot
            </div>
            <div className="grid grid-cols-2 gap-3 tabular-nums">
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                <div className="font-display text-2xl font-bold text-white">8</div>
                <div className="text-[11px] text-slate-300 mt-0.5">Active Programs</div>
              </div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                <div className="font-display text-2xl font-bold text-emerald-300">36</div>
                <div className="text-[11px] text-slate-300 mt-0.5">Max Batch Cap</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-200 pt-1">
              <Award className="w-4 h-4 text-amber-300 shrink-0" />
              <span>ASAT Merit Scholarships up to 40% Off</span>
            </div>
          </div>
        }
      />

      {/* Filterable Courses */}
      <section className="bg-white dark:bg-[#090D16] py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 p-4 sm:p-5 space-y-4 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                      category === cat
                        ? 'text-white border-transparent shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-[#E2E8F0] dark:border-slate-700 text-[#334155] dark:text-slate-300 hover:bg-slate-50'
                    }`}
                    style={category === cat ? { backgroundColor: 'var(--color-primary)' } : undefined}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search JEE, NEET, CET, batch code..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/80 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Fee Limit:</span>
                {[
                  { id: 'All', label: 'All Budgets' },
                  { id: 'under30', label: 'Under ₹30,000' },
                  { id: '30to50', label: '₹30k – ₹50k' },
                  { id: 'above50', label: '₹50,000+' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setFeeBand(opt.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                      feeBand === opt.id
                        ? 'text-white border-transparent'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                    style={feeBand === opt.id ? { backgroundColor: '#1D4ED8' } : undefined}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                >
                  <option value="default">Sort: Recommended</option>
                  <option value="low">Fee: Low to High</option>
                  <option value="high">Fee: High to Low</option>
                </select>
                <span className="text-xs font-bold text-slate-500 tabular-nums">
                  {filtered.length} / {COURSES.length} Programs
                </span>
                {(category !== 'All' || feeBand !== 'All' || sortBy !== 'default' || search) && (
                  <button
                    onClick={() => {
                      setCategory('All');
                      setFeeBand('All');
                      setSortBy('default');
                      setSearch('');
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold text-rose-600 bg-rose-500/10 hover:bg-rose-500/20"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          <div
            key={`${category}-${feeBand}-${sortBy}-${search}`}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up"
          >
            {filtered.map((course) => (
              <div
                key={course.id}
                className="group rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div
                    className="p-5 text-white relative overflow-hidden"
                    style={{
                      background:
                        'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 55%, var(--color-accent) 135%)',
                    }}
                  >
                    <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />
                    <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/15 border border-white/20 text-amber-300">
                        {course.category}
                      </span>
                      <span className="font-mono px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-950/40 border border-white/15 text-white">
                        {course.batchCode}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white leading-snug relative z-10">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-200/90 mt-1 relative z-10">
                      Eligibility: {course.eligibility}
                    </p>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {course.subjects.map((sub) => (
                        <span
                          key={sub}
                          className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-[#334155] dark:text-slate-300"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-2 p-3 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-[#E2E8F0] dark:border-slate-700/60 text-xs">
                      <div className="flex items-center justify-between gap-2 text-[#334155] dark:text-slate-300">
                        <span className="flex items-center gap-1.5 truncate">
                          <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                          <span className="truncate">{course.timing}</span>
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400 shrink-0 tabular-nums">
                          {course.seatsLeft} Left
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#334155] dark:text-slate-300">
                        <Users className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                        <span className="truncate">{course.faculty}</span>
                      </div>
                    </div>

                    <ul className="space-y-1.5">
                      {course.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-[#334155] dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#F8FAFC] dark:bg-slate-900/60 border-t border-[#E2E8F0] dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">Annual Fee</div>
                      <div className="font-display text-lg font-bold text-[#0B132B] dark:text-white tabular-nums">
                        {formatINR(course.totalFee)}
                      </div>
                    </div>
                    <button
                      onClick={() => onOpenSyllabus(course)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                    >
                      View Details
                    </button>
                  </div>
                  <button
                    onClick={() => onOpenDemo(course.id)}
                    className="w-full py-2.5 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95 transition"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  >
                    Join Course
                  </button>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Academic Services Ecosystem */}
      <section className="bg-[#EFF6FF] dark:bg-[#0D1322] py-16">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full"
              style={{ backgroundColor: 'var(--color-trust-soft)', color: 'var(--color-trust)' }}
            >
              <Sparkles className="w-3.5 h-3.5" /> Beyond Classroom Teaching
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] dark:text-white mt-2">
              6 Core Academic Services Included for Every Scholar
            </h2>
          </div>

          <div
            key={`${category}-${search}`}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up"
          >
            {ACADEMIC_SERVICES.map((srv, idx) => (
              <div
                key={srv.id}
                className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300 space-y-3"
              >
                <span className="absolute right-4 top-3 font-mono text-3xl font-bold text-slate-100 dark:text-slate-800 select-none">
                  0{idx + 1}
                </span>
                <div className="flex items-center justify-between relative z-10">
                  <span
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                    style={{ backgroundColor: 'var(--color-accent-soft)', color: 'var(--color-accent)' }}
                  >
                    {srv.category}
                  </span>
                  <BookOpen className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0B132B] dark:text-white relative z-10">
                  {srv.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-400 leading-relaxed">
                  {srv.summary}
                </p>
                <ul className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {srv.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs font-medium text-[#334155] dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
