import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Trophy, BadgeCheck, TrendingUp, Award, GraduationCap, Search } from 'lucide-react';
import SmartImage from '../SmartImage';
import AnimatedCounter from '../AnimatedCounter';
import ScrollReveal from '../ScrollReveal';
import PageHeroBanner from '../PageHeroBanner';
import { TOPPERS, YOY_SELECTIONS_DATA } from '../../data/mockData';

const RESULT_HIGHLIGHTS = [
  { target: 146, suffix: '+', label: 'JEE Main & Adv Qualifiers', sub: '2025 Academic Cycle', color: '#1D4ED8' },
  { target: 122, suffix: '+', label: 'NEET Medical Selections', sub: 'Govt. & AIIMS Quota', color: '#059669' },
  { target: 245, suffix: '+', label: 'MHT-CET 98+%ile Scorers', sub: 'COEP / VJTI / ICT', color: '#D97706' },
  { target: 258, suffix: '+', label: '95%+ Board Merit Scholars', sub: 'HSC & CBSE Std 10/12', color: '#0B132B' },
];

export default function ResultsPage({ onVerifyTopper }) {
  const [examFilter, setExamFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All Years');
  const [search, setSearch] = useState('');

  const exams = ['All', 'JEE Advanced', 'NEET UG', 'MHT-CET', 'HSC Board'];
  const years = ['All Years', '2025', '2024'];

  const filtered = TOPPERS.filter((top) => {
    const mExam = examFilter === 'All' || top.examCategory === examFilter;
    const mYear = yearFilter === 'All Years' || top.year === yearFilter;
    const mSearch =
      top.name.toLowerCase().includes(search.toLowerCase()) ||
      top.college.toLowerCase().includes(search.toLowerCase()) ||
      top.rollCode.toLowerCase().includes(search.toLowerCase());
    return mExam && mYear && mSearch;
  });

  return (
    <div className="animate-fade-up">
      {/* Full-Width Background Hero Banner */}
      <PageHeroBanner
        bgImage="/images/hero-cbt-lab.jpg"
        bgAlt="Aarambh Scholars CBT Exam Lab"
        badgeIcon={Trophy}
        badgeText="Verified Academic Track Record"
        titleLead="Results &"
        titleAccent="Top Rankers Wall"
        subtitle="Filter verified toppers by entrance exam and academic year, inspect official subject-wise scorecards, and explore our 5-year selection growth."
        hasOverlapBelow
        rightPanel={
          <div className="w-full lg:w-80 p-5 rounded-2xl bg-slate-950/60 border border-white/15 backdrop-blur-xl shadow-2xl space-y-3.5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-300 border-b border-white/10 pb-2.5">
              2025 Verified Highlights
            </div>
            <div className="grid grid-cols-2 gap-3 tabular-nums">
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                <div className="flex items-center gap-1 text-[11px] text-amber-300 font-semibold">
                  <Award className="w-3.5 h-3.5" /> JEE Adv
                </div>
                <div className="font-display text-xl font-bold text-white mt-1">AIR 245</div>
              </div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/10">
                <div className="flex items-center gap-1 text-[11px] text-emerald-300 font-semibold">
                  <GraduationCap className="w-3.5 h-3.5" /> NEET UG
                </div>
                <div className="font-display text-xl font-bold text-white mt-1">688 / 720</div>
              </div>
            </div>
            <div className="text-xs text-slate-300 pt-1 flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>All scorecards include roll-code verification</span>
            </div>
          </div>
        }
      />

      {/* Animated Result Counters Strip */}
      <section className="relative z-20 -mt-6 sm:-mt-9 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-3xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0] dark:divide-slate-800">
            {RESULT_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="relative p-5 sm:p-6 hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition">
                <div className="absolute top-0 inset-x-0 h-1" style={{ backgroundColor: item.color }} />
                <div className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums" style={{ color: item.color }}>
                  <AnimatedCounter target={item.target} suffix={item.suffix} />
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#0B132B] dark:text-white mt-1.5">{item.label}</div>
                <div className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Toppers Wall */}
      <section className="bg-white dark:bg-[#090D16] py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {exams.map((ex) => (
                <button
                  key={ex}
                  onClick={() => setExamFilter(ex)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                    examFilter === ex
                      ? 'text-white border-transparent shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-[#E2E8F0] dark:border-slate-700 text-[#334155] dark:text-slate-300 hover:bg-slate-50'
                  }`}
                  style={examFilter === ex ? { backgroundColor: 'var(--color-primary)' } : undefined}
                >
                  {ex}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-52">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Name, IIT, roll code..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs sm:text-sm bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none"
                />
              </div>
              {years.map((yr) => (
                <button
                  key={yr}
                  onClick={() => setYearFilter(yr)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition tabular-nums ${
                    yearFilter === yr
                      ? 'text-white border-transparent shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-[#E2E8F0] dark:border-slate-700 text-[#334155] dark:text-slate-300'
                  }`}
                  style={yearFilter === yr ? { backgroundColor: 'var(--color-accent)' } : undefined}
                >
                  {yr}
                </button>
              ))}
              {(examFilter !== 'All' || yearFilter !== 'All Years' || search) && (
                <button
                  onClick={() => {
                    setExamFilter('All');
                    setYearFilter('All Years');
                    setSearch('');
                  }}
                  className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-rose-600 bg-rose-500/10 hover:bg-rose-500/20"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="p-10 text-center rounded-2xl bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 text-sm text-[#64748B]">
              No rankers match this exact filter combination. Reset filters to view all verified achievers.
            </div>
          ) : (
            <div
              key={`${examFilter}-${yearFilter}-${search}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up"
            >
              {filtered.map((student) => (
                <div
                  key={student.id}
                  className="group rounded-2xl bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 overflow-hidden shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-72 bg-slate-900 overflow-hidden">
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
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-500 text-slate-950 shadow-xs tabular-nums">
                        {student.year}
                      </span>
                      <div className="absolute bottom-3 left-4 right-4">
                        <div className="text-xs font-semibold text-amber-300">{student.exam}</div>
                        <h3 className="font-display text-lg font-bold text-white">{student.name}</h3>
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <div
                        className="font-display text-lg font-bold tabular-nums"
                        style={{ color: 'var(--color-accent)' }}
                      >
                        {student.rankProof}
                      </div>
                      <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-slate-400 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                        <span className="font-mono font-semibold">{student.batch}</span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400 truncate max-w-[185px]">
                          {student.college}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      onClick={() => onVerifyTopper(student)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white hover:opacity-95 transition"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    >
                      <BadgeCheck className="w-4 h-4 text-emerald-400" />
                      Result Proof
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollReveal>
      </section>

      {/* Year-on-Year Selection Chart */}
      <section className="bg-[#EFF6FF] dark:bg-[#0D1322] py-14">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B132B] dark:text-white flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-emerald-600" />
                  Year-on-Year Qualifying Selections (2021–2025)
                </h2>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 mt-1">
                  Consistent upward trajectory across JEE, NEET UG, MHT-CET & 95%+ Board Merit Scholars.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 tabular-nums self-start">
                +104% Growth Over 5 Years
              </span>
            </div>

            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={YOY_SELECTIONS_DATA} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.25} />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="#64748b" />
                  <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      backgroundColor: '#0B132B',
                      color: '#fff',
                      border: 'none',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="jee" name="JEE Main/Adv" fill="#1D4ED8" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="neet" name="NEET UG" fill="#059669" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="cet" name="MHT-CET 98+%ile" fill="#D97706" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="boards" name="95%+ Board Merit" fill="#0B132B" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
