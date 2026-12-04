import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  BarChart,
  Bar,
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Users,
  IndianRupee,
  AlertCircle,
  CalendarCheck,
  TrendingUp,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Filter,
  RotateCcw,
  Star,
  Clock,
  Sparkles,
  BookOpen,
  Trophy,
  GraduationCap,
} from 'lucide-react';
import {
  MONTHLY_REVENUE_DATA,
  ATTENDANCE_TREND,
  SUBJECT_PERFORMANCE,
  GRADE_DISTRIBUTION,
  STUDENT_MOCK_PROGRESS,
  STUDENT_SUBJECT_BARS,
  PARENT_ATTENDANCE_MONTHS,
} from '../../data/mockData';
import { formatINR, getFeeStatus } from '../../utils/format';
import AnimatedCounter from '../AnimatedCounter';
import SmartImage from '../SmartImage';

const EXEC_TOOLTIP_STYLE = {
  borderRadius: '14px',
  border: '1px solid rgba(148, 163, 184, 0.25)',
  backgroundColor: '#0B132B',
  color: '#F8FAFC',
  fontSize: '12px',
  boxShadow: '0 12px 30px rgba(2, 6, 23, 0.35)',
};

export default function ExecutiveDashboard({
  t,
  role,
  students,
  expenses = [],
  doubts = [],
  leads = [],
  onNavigate,
}) {
  const [batchFilter, setBatchFilter] = useState('All');
  const [periodFilter, setPeriodFilter] = useState('6M'); // 6M | 3M
  const [subjectFilter, setSubjectFilter] = useState('All');

  const batches = ['All', ...new Set(students.map((s) => s.batch))];

  const scopedStudents =
    batchFilter === 'All' ? students : students.filter((s) => s.batch === batchFilter);

  const totalCollected = scopedStudents.reduce((acc, s) => acc + s.paidFee, 0);
  const totalFeeSum = scopedStudents.reduce((acc, s) => acc + s.totalFee, 0);
  const totalPending = Math.max(0, totalFeeSum - totalCollected);
  const avgAttendance = Math.round(
    scopedStudents.reduce((acc, s) => acc + s.attendancePct, 0) / Math.max(1, scopedStudents.length)
  );
  const avgMockScore = Math.round(
    scopedStudents.reduce((acc, s) => acc + s.avgScore, 0) / Math.max(1, scopedStudents.length)
  );
  const overdueCount = scopedStudents.filter(
    (s) => getFeeStatus(s.totalFee, s.paidFee, s.nextDueDate) === 'Overdue'
  ).length;
  const absentTodayCount = scopedStudents.filter((s) => s.lastStatus === 'Absent').length;
  const openDoubtsCount = doubts.filter((d) => d.status === 'Open').length;
  const activeLeadsCount = leads.filter((l) => l.stage !== 'Admitted').length;

  // Aarav Kulkarni is our primary demo Student / Parent child
  const primaryStudent = students[0];
  const pendingBalance = Math.max(0, primaryStudent.totalFee - primaryStudent.paidFee);

  // Filtered chart datasets
  const revenueSlice = periodFilter === '3M' ? MONTHLY_REVENUE_DATA.slice(-3) : MONTHLY_REVENUE_DATA;
  const revenueWithProfit = revenueSlice.map((m) => ({
    ...m,
    surplus: m.collected - m.expenses,
  }));

  const mockSlice = periodFilter === '3M' ? STUDENT_MOCK_PROGRESS.slice(-4) : STUDENT_MOCK_PROGRESS;
  const subjectBarsFiltered =
    subjectFilter === 'All'
      ? STUDENT_SUBJECT_BARS
      : STUDENT_SUBJECT_BARS.filter((s) => s.subject === subjectFilter);

  const parentAttSlice =
    periodFilter === '3M' ? PARENT_ATTENDANCE_MONTHS.slice(-3) : PARENT_ATTENDANCE_MONTHS;

  const kpiCards =
    role === 'student'
      ? [
          {
            label: 'My Live Attendance',
            numValue: primaryStudent.attendancePct,
            suffix: '%',
            formatted: null,
            trend: '+2.4% vs Batch Avg',
            progress: primaryStudent.attendancePct,
            icon: CalendarCheck,
            gradient: 'from-emerald-500 to-teal-600',
            color: '#059669',
          },
          {
            label: 'Mock Test Average',
            numValue: primaryStudent.avgScore,
            suffix: '%',
            formatted: null,
            trend: 'Rank #1 in EVE-12-JEE',
            progress: primaryStudent.avgScore,
            icon: Trophy,
            gradient: 'from-blue-600 to-indigo-700',
            color: '#1D4ED8',
          },
          {
            label: 'Fee Paid to Date',
            numValue: null,
            formatted: formatINR(primaryStudent.paidFee),
            trend: pendingBalance === 0 ? '100% Fee Cleared' : 'Installment Active',
            progress: Math.round((primaryStudent.paidFee / Math.max(1, primaryStudent.totalFee)) * 100),
            icon: IndianRupee,
            gradient: 'from-amber-500 to-orange-600',
            color: '#D97706',
          },
          {
            label: 'Pending Balance',
            numValue: null,
            formatted: formatINR(pendingBalance),
            trend: pendingBalance === 0 ? 'No Dues Remaining' : `Due: ${primaryStudent.nextDueDate}`,
            progress: pendingBalance === 0 ? 100 : 45,
            icon: AlertCircle,
            gradient: 'from-slate-700 to-[#0B132B]',
            color: '#0B132B',
          },
        ]
      : role === 'parent'
      ? [
          {
            label: "Ward's Attendance",
            numValue: primaryStudent.attendancePct,
            suffix: '%',
            formatted: null,
            trend: '+7% above Batch Avg',
            progress: primaryStudent.attendancePct,
            icon: CalendarCheck,
            gradient: 'from-emerald-500 to-teal-600',
            color: '#059669',
          },
          {
            label: 'Ward Test Average',
            numValue: primaryStudent.avgScore,
            suffix: '%',
            formatted: null,
            trend: 'Top 5% AIR Bracket',
            progress: primaryStudent.avgScore,
            icon: Award,
            gradient: 'from-blue-600 to-indigo-700',
            color: '#1D4ED8',
          },
          {
            label: 'Total Fee Paid',
            numValue: null,
            formatted: formatINR(primaryStudent.paidFee),
            trend: 'GST Receipt Available',
            progress: Math.round((primaryStudent.paidFee / Math.max(1, primaryStudent.totalFee)) * 100),
            icon: IndianRupee,
            gradient: 'from-amber-500 to-orange-600',
            color: '#D97706',
          },
          {
            label: 'Next Installment Due',
            numValue: null,
            formatted: formatINR(pendingBalance),
            trend: pendingBalance === 0 ? 'All Clear • Verified' : `Due: ${primaryStudent.nextDueDate}`,
            progress: pendingBalance === 0 ? 100 : 50,
            icon: CheckCircle2,
            gradient: 'from-slate-700 to-[#0B132B]',
            color: '#0B132B',
          },
        ]
      : role === 'teacher'
      ? [
          {
            label: 'Filtered Scholars',
            numValue: scopedStudents.length,
            suffix: ' Active',
            formatted: null,
            trend: batchFilter === 'All' ? 'Across 5 Pune Batches' : `Batch: ${batchFilter}`,
            progress: 90,
            icon: Users,
            gradient: 'from-blue-600 to-indigo-700',
            color: '#1D4ED8',
          },
          {
            label: 'Batch Avg Attendance',
            numValue: avgAttendance,
            suffix: '%',
            formatted: null,
            trend: `${absentTodayCount} Absent Today`,
            progress: avgAttendance,
            icon: CalendarCheck,
            gradient: 'from-emerald-500 to-teal-600',
            color: '#059669',
          },
          {
            label: 'Batch Mock Avg Score',
            numValue: avgMockScore,
            suffix: '%',
            formatted: null,
            trend: '+4.2% Weekly Velocity',
            progress: avgMockScore,
            icon: Award,
            gradient: 'from-amber-500 to-orange-600',
            color: '#D97706',
          },
          {
            label: 'Open Doubt Queue',
            numValue: openDoubtsCount,
            suffix: ' Pending',
            formatted: null,
            trend: 'Avg 18-Min Response',
            progress: 78,
            icon: BookOpen,
            gradient: 'from-slate-700 to-[#0B132B]',
            color: '#0B132B',
          },
        ]
      : [
          {
            label: t.kpis.totalStudents,
            numValue: scopedStudents.length,
            suffix: ' Roster',
            formatted: null,
            trend: batchFilter === 'All' ? '1,250+ Institute Total' : `Filtered: ${batchFilter}`,
            progress: 94,
            icon: Users,
            gradient: 'from-blue-600 to-indigo-700',
            color: '#1D4ED8',
          },
          {
            label: t.kpis.feeCollected,
            numValue: null,
            formatted: formatINR(totalCollected),
            trend: `${Math.round((totalCollected / Math.max(1, totalFeeSum)) * 100)}% Collection Ratio`,
            progress: Math.round((totalCollected / Math.max(1, totalFeeSum)) * 100),
            icon: IndianRupee,
            gradient: 'from-emerald-500 to-teal-600',
            color: '#059669',
          },
          {
            label: t.kpis.pendingDues,
            numValue: null,
            formatted: formatINR(totalPending),
            trend: `${overdueCount} Overdue Reminders`,
            progress: Math.max(15, 100 - Math.round((totalCollected / Math.max(1, totalFeeSum)) * 100)),
            icon: AlertCircle,
            gradient: 'from-amber-500 to-orange-600',
            color: '#D97706',
          },
          {
            label: t.kpis.avgAttendance,
            numValue: avgAttendance,
            suffix: '%',
            formatted: null,
            trend: `+3.1% ${t.kpis.vsLastMonth}`,
            progress: avgAttendance,
            icon: CalendarCheck,
            gradient: 'from-slate-700 to-[#0B132B]',
            color: '#0B132B',
          },
        ];

  const renderStars = (count) => (
    <div className="flex items-center gap-0.5 text-amber-400">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`w-3.5 h-3.5 ${n <= count ? 'fill-current' : 'text-slate-300 dark:text-slate-700'}`}
        />
      ))}
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-up">
      {/* 1. EXECUTIVE ROLE BANNER */}
      <div
        className="rounded-3xl p-6 sm:p-7 text-white shadow-xl relative overflow-hidden"
        style={{
          background:
            role === 'student'
              ? 'linear-gradient(135deg, var(--color-primary) 0%, #1E293B 55%, #D97706 150%)'
              : role === 'parent'
              ? 'linear-gradient(135deg, var(--color-primary) 0%, #0F4C5C 58%, #059669 145%)'
              : role === 'teacher'
              ? 'linear-gradient(135deg, var(--color-primary) 0%, #164E63 55%, #059669 140%)'
              : 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 55%, var(--color-accent) 140%)',
        }}
      >
        <div className="absolute -right-10 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            {/* Academy Brand Logo & Role Avatar Crest */}
            <div className="hidden sm:flex flex-col items-center gap-1.5 shrink-0">
              <div className="w-16 h-16 rounded-2xl bg-white/15 border-2 border-amber-300/70 backdrop-blur-md shadow-lg overflow-hidden flex items-center justify-center relative">
                {role === 'parent' ? (
                  <GraduationCap className="w-8 h-8 text-amber-300" />
                ) : (
                  <SmartImage
                    src={
                      role === 'admin'
                        ? '/images/director-sharma.jpg'
                        : role === 'teacher'
                        ? '/images/faculty-priya.jpg'
                        : '/images/student-aarav.jpg'
                    }
                    alt={t.roles[role]}
                    fallbackText={t.brandName}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-950/50 border border-white/15 text-[9px] font-bold uppercase tracking-wider text-amber-300">
                <GraduationCap className="w-2.5 h-2.5" /> Aarambh
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/15 border border-white/20 text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  {t.brandName} • {t.roles[role]}
                </span>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 border border-emerald-400/30 text-emerald-300">
                  FC Road Pune HQ
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {role === 'admin' && 'Institute Command & Revenue Cockpit'}
                {role === 'teacher' && 'Faculty Academic & Batch Analytics'}
                {role === 'student' && `Welcome Back, ${primaryStudent.name}`}
                {role === 'parent' && `Guardian Transparency Portal — ${primaryStudent.name}`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200/90 max-w-2xl">
                {role === 'admin' &&
                  'Monitor fee recovery, net surplus, live batch attendance velocity, and admission conversions across all Pune centers.'}
                {role === 'teacher' &&
                  'Track batch-wise attendance consistency, subject mastery benchmarks, homework submissions, and student doubts.'}
                {role === 'student' &&
                  `${primaryStudent.batch} (${primaryStudent.rollNo}) • Track your CBT rank trajectory, subject accuracy, and daily practice goals.`}
                {role === 'parent' &&
                  `Live visibility into ${primaryStudent.name}'s attendance, subject-wise CBT marks, mentor feedback, and fee receipts.`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              onClick={() => onNavigate('attendance')}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-md transition"
            >
              {role === 'student' || role === 'parent' ? 'View My Attendance' : 'Smart Attendance'}
            </button>
            <button
              onClick={() =>
                onNavigate(
                  role === 'student'
                    ? 'homework'
                    : role === 'parent'
                    ? 'tools'
                    : role === 'teacher'
                    ? 'exams'
                    : 'fees'
                )
              }
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white text-[#0B132B] shadow-lg hover:-translate-y-0.5 transition"
            >
              {role === 'student' && 'Take Live MCQ Quiz →'}
              {role === 'parent' && 'Book PTM & ID Card →'}
              {role === 'teacher' && 'Enter Weekly Marks →'}
              {role === 'admin' && 'Fees & P&L Ledger →'}
            </button>
          </div>
        </div>
      </div>

      {/* 2. TOP KPI COUNTING SECTION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="group relative rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Top Gradient Accent Bar */}
              <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${card.gradient}`} />

              <div className="flex items-start justify-between gap-3 pt-1">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
                    {card.label}
                  </p>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B132B] dark:text-white mt-2 tabular-nums leading-none">
                    {card.formatted ? (
                      card.formatted
                    ) : (
                      <AnimatedCounter target={card.numValue} suffix={card.suffix} duration={950} />
                    )}
                  </div>
                </div>
                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              {/* Mini Progress Bar */}
              <div className="mt-4 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${card.gradient} transition-all duration-700`}
                  style={{ width: `${Math.min(100, Math.max(12, card.progress))}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-bold tabular-nums">
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                  {card.trend}
                </span>
                <span className="text-slate-400">{card.progress}%</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. INTERACTIVE DASHBOARD FILTER BAR */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 px-4 py-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B132B] dark:text-slate-200 mr-1">
            <Filter className="w-3.5 h-3.5 text-blue-600" />
            {role === 'student' || role === 'parent' ? 'Subject Filter:' : 'Batch Filter:'}
          </span>

          {role === 'admin' || role === 'teacher'
            ? batches.map((b) => (
                <button
                  key={b}
                  onClick={() => setBatchFilter(b)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                    batchFilter === b
                      ? 'text-white border-transparent shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                  style={batchFilter === b ? { backgroundColor: 'var(--color-accent)' } : undefined}
                >
                  {b}
                </button>
              ))
            : ['All', 'Physics', 'Chemistry', 'Mathematics'].map((sub) => (
                <button
                  key={sub}
                  onClick={() => setSubjectFilter(sub)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                    subjectFilter === sub
                      ? 'text-white border-transparent shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                  style={subjectFilter === sub ? { backgroundColor: 'var(--color-accent)' } : undefined}
                >
                  {sub}
                </button>
              ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
            {[
              { id: '6M', label: role === 'student' ? 'All 7 Tests' : '6 Months' },
              { id: '3M', label: role === 'student' ? 'Recent 4' : 'Last 3M' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setPeriodFilter(opt.id)}
                className={`px-3 py-1 rounded-lg transition ${
                  periodFilter === opt.id
                    ? 'bg-white dark:bg-slate-900 text-[#0B132B] dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {(batchFilter !== 'All' || subjectFilter !== 'All' || periodFilter !== '6M') && (
            <button
              onClick={() => {
                setBatchFilter('All');
                setSubjectFilter('All');
                setPeriodFilter('6M');
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-rose-600 bg-rose-500/10 hover:bg-rose-500/20 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* 4. ACTIONABLE QUEUE (ADMIN & TEACHER) */}
      {(role === 'admin' || role === 'teacher') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {role === 'admin' && (
            <button
              onClick={() => onNavigate('fees')}
              className="text-left p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 hover:bg-amber-500/15 transition flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-xs font-bold text-amber-700 dark:text-amber-300">Overdue Fee Alerts</div>
                <div className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                  {overdueCount} Scholars
                </div>
              </div>
              <span className="text-xs font-bold text-amber-700 dark:text-amber-300">Remind →</span>
            </button>
          )}

          <button
            onClick={() => onNavigate('attendance')}
            className="text-left p-4 rounded-2xl bg-rose-500/10 border border-rose-500/25 hover:bg-rose-500/15 transition flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-xs font-bold text-rose-700 dark:text-rose-300">Today’s Absentees</div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                {absentTodayCount} Alerts
              </div>
            </div>
            <span className="text-xs font-bold text-rose-700 dark:text-rose-300">Notify →</span>
          </button>

          <button
            onClick={() => onNavigate('doubts')}
            className="text-left p-4 rounded-2xl bg-blue-500/10 border border-blue-500/25 hover:bg-blue-500/15 transition flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-xs font-bold text-blue-700 dark:text-blue-300">Open Student Doubts</div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                {openDoubtsCount} Pending
              </div>
            </div>
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300">Resolve →</span>
          </button>

          {role === 'teacher' && (
            <button
              onClick={() => onNavigate('homework')}
              className="text-left p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 hover:bg-indigo-500/15 transition flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">DPP Grading Queue</div>
                <div className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                  3 Active Sets
                </div>
              </div>
              <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">Review →</span>
            </button>
          )}

          <button
            onClick={() => onNavigate(role === 'admin' ? 'crm' : 'exams')}
            className="text-left p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 hover:bg-emerald-500/15 transition flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {role === 'admin' ? 'Active Admission Leads' : 'Weekly Test Marks'}
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                {role === 'admin' ? `${activeLeadsCount} Pipeline` : 'Publish CBT'}
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Open →</span>
          </button>
        </div>
      )}

      {/* 5. ROLE-SPECIFIC ATTRACTIVE ANALYTICS CHARTS */}
      {role === 'admin' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Revenue, Pending & Net Surplus Composed Chart */}
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
                    Fee Collection, Pending Dues & Net Surplus (INR)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Moderated monthly cashflow across FC Road, Kothrud & Viman Nagar
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-xs font-bold tabular-nums">
                  <ArrowUpRight className="w-3.5 h-3.5" /> 93.0% Recovery
                </span>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={revenueWithProfit} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gradCollected" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1D4ED8" stopOpacity={0.95} />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.65} />
                      </linearGradient>
                      <linearGradient id="gradPending" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D97706" stopOpacity={0.95} />
                        <stop offset="100%" stopColor="#FBBF24" stopOpacity={0.7} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748b" />
                    <YAxis
                      tick={{ fontSize: 11 }}
                      stroke="#64748b"
                      tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                    />
                    <Tooltip formatter={(val) => formatINR(val)} contentStyle={EXEC_TOOLTIP_STYLE} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="collected" name="Collected Fee" fill="url(#gradCollected)" radius={[7, 7, 0, 0]} />
                    <Bar dataKey="pending" name="Pending Dues" fill="url(#gradPending)" radius={[7, 7, 0, 0]} />
                    <Line
                      type="monotone"
                      dataKey="surplus"
                      name="Net Monthly Surplus"
                      stroke="#059669"
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#059669', strokeWidth: 2, stroke: '#fff' }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Batch-Wise Attendance Velocity AreaChart */}
            <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <div className="mb-4">
                <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
                  Batch-Wise Attendance Velocity (%)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  5-week biometric & QR check-in consistency
                </p>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ATTENDANCE_TREND} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gradJee" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1D4ED8" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#1D4ED8" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="gradMorn" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                    <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#64748b" />
                    <YAxis domain={[80, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                    <Tooltip formatter={(v) => `${v}%`} contentStyle={EXEC_TOOLTIP_STYLE} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Area
                      type="monotone"
                      dataKey="EVE-12-JEE"
                      stroke="#1D4ED8"
                      fill="url(#gradJee)"
                      strokeWidth={2.5}
                    />
                    <Area
                      type="monotone"
                      dataKey="MORN-10A"
                      stroke="#059669"
                      fill="url(#gradMorn)"
                      strokeWidth={2.5}
                    />
                    <Area
                      type="monotone"
                      dataKey="MORN-11-SCI"
                      stroke="#D97706"
                      fillOpacity={0}
                      strokeWidth={2.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Admin Panel: Where Funds Were Spent & Who Was Paid Summary */}
          {expenses.length > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
                    Institute Expense & Payout Audit (Where Spent & Who Was Paid)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Live ledger breakdown of faculty honorariums, campus rent, printing & IT bills
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('fees')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-white shadow-xs hover:opacity-95 transition"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  Open Expense Register →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 tabular-nums">
                {expenses.slice(0, 4).map((exp) => (
                  <div
                    key={exp.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                        {exp.head || 'Expense'}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          exp.status === 'Cleared'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                            : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {exp.status}
                      </span>
                    </div>
                    <div className="font-bold text-xs sm:text-sm text-[#0B132B] dark:text-white truncate">
                      Paid to: {exp.paidTo || 'Vendor'}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {exp.category}
                    </div>
                    <div className="pt-1 flex items-center justify-between text-xs font-extrabold">
                      <span className="text-slate-400 font-medium">{exp.center || 'FC Road HQ'}</span>
                      <span className="text-rose-600 dark:text-rose-400">-{formatINR(exp.amount)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {role === 'teacher' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Teacher Attendance Area Chart */}
          <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
                  Weekly Classroom Attendance Velocity (%)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Live presence consistency across active batches
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-xs font-bold tabular-nums">
                {avgAttendance}% Avg
              </span>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ATTENDANCE_TREND} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="tGrad1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="tGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1D4ED8" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#1D4ED8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                  <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#64748b" />
                  <YAxis domain={[80, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={EXEC_TOOLTIP_STYLE} />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Area type="monotone" dataKey="EVE-12-JEE" stroke="#1D4ED8" fill="url(#tGrad2)" strokeWidth={2.5} />
                  <Area type="monotone" dataKey="MORN-10A" stroke="#059669" fill="url(#tGrad1)" strokeWidth={2.5} />
                  <Area type="monotone" dataKey="WKND-CET-26" stroke="#D97706" fillOpacity={0} strokeWidth={2.2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Teacher Subject Mastery Bar Chart */}
          <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
            <div className="mb-4">
              <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
                Subject-Wise Batch Score vs Target Benchmark
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Identify weak concepts across weekly CBT & DPP assessments
              </p>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SUBJECT_PERFORMANCE} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="tBarAvg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#059669" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity={0.7} />
                    </linearGradient>
                    <linearGradient id="tBarTarget" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0B132B" />
                      <stop offset="100%" stopColor="#334155" stopOpacity={0.75} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                  <XAxis dataKey="subject" tick={{ fontSize: 11 }} stroke="#64748b" />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={EXEC_TOOLTIP_STYLE} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="avg" name="Batch Actual %" fill="url(#tBarAvg)" radius={[7, 7, 0, 0]} />
                  <Bar dataKey="target" name="HOD Target %" fill="url(#tBarTarget)" radius={[7, 7, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {role === 'student' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Student CBT Score Progression Area Chart */}
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
                  My CBT Mock Score Trajectory vs Batch Average (%)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  +14% accuracy gain from CBT-01 to CBT-07
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-blue-500/15 text-blue-700 dark:text-blue-400 text-xs font-bold tabular-nums">
                Latest: 95% (Rank #1)
              </span>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockSlice} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="stuMyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1D4ED8" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#1D4ED8" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="stuTopGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D97706" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#D97706" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                  <XAxis dataKey="test" tick={{ fontSize: 12 }} stroke="#64748b" />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={EXEC_TOOLTIP_STYLE} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area type="monotone" dataKey="topper" name="Batch Topper %" stroke="#D97706" fill="url(#stuTopGrad)" strokeWidth={2} strokeDasharray="4 4" />
                  <Area type="monotone" dataKey="myScore" name="My Score %" stroke="#1D4ED8" fill="url(#stuMyGrad)" strokeWidth={3} />
                  <Area type="monotone" dataKey="batchAvg" name="Batch Average %" stroke="#059669" fillOpacity={0} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Student Subject Mastery Grouped Bar Chart */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
            <div className="mb-4">
              <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
                My Subject Mastery vs Class Avg (%)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Live breakdown across PCM & CBT telemetry
              </p>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectBarsFiltered} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="stuSubGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1D4ED8" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.75} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                  <XAxis dataKey="subject" tick={{ fontSize: 11 }} stroke="#64748b" />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={EXEC_TOOLTIP_STYLE} />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar dataKey="myMarks" name="My Score %" fill="url(#stuSubGrad)" radius={[7, 7, 0, 0]} />
                  <Bar dataKey="batchAvg" name="Class Avg %" fill="#94A3B8" radius={[7, 7, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {role === 'parent' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Parent Ward Monthly Attendance Trend */}
          <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
                  {primaryStudent.name}&apos;s Monthly Attendance vs Batch Avg (%)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Consistent 92%–98% punctuality verified via gate QR
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-xs font-bold tabular-nums">
                96% Overall
              </span>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={parentAttSlice} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="pWardGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748b" />
                  <YAxis domain={[75, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={EXEC_TOOLTIP_STYLE} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area type="monotone" dataKey="ward" name="Aarav Attendance %" stroke="#059669" fill="url(#pWardGrad)" strokeWidth={3} />
                  <Area type="monotone" dataKey="batchAvg" name="Batch Average %" stroke="#1D4ED8" fillOpacity={0} strokeWidth={2} strokeDasharray="4 4" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Parent Subject Comparison + Mentor Feedback */}
          <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
                Subject-Wise Exam Score vs Target (%)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                Subject scores across recent Physics, Chemistry & Mathematics tests
              </p>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectBarsFiltered} margin={{ top: 6, right: 8, left: -14, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                    <XAxis dataKey="subject" tick={{ fontSize: 11 }} stroke="#64748b" />
                    <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                    <Tooltip formatter={(v) => `${v}%`} contentStyle={EXEC_TOOLTIP_STYLE} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="myMarks" name="Ward Score %" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="target" name="Mentor Target %" fill="#D97706" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#0B132B] dark:text-white">
                  Mentor Remark: Prof. Rajesh Sharma
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  &ldquo;{primaryStudent.behavior.remarks}&rdquo;
                </p>
              </div>
              <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                <span className="text-[10px] font-bold uppercase text-slate-400">Discipline & Clarity</span>
                {renderStars(primaryStudent.behavior.discipline)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. SECONDARY ANALYTICS ROW (ALL ROLES GET CLEAN TAILORED VISUALS) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
            {role === 'student' || role === 'parent'
              ? 'Scholar Competency Radar vs Target'
              : 'Subject-Wise Average Test Performance vs Target'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Aggregated across weekly DPPs & NTA CBT mock exams
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={SUBJECT_PERFORMANCE}>
                <PolarGrid stroke="#94a3b8" strokeOpacity={0.3} />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748b' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar
                  name={role === 'student' || role === 'parent' ? 'Scholar %' : 'Batch Avg %'}
                  dataKey="avg"
                  stroke="#1D4ED8"
                  fill="#1D4ED8"
                  fillOpacity={0.35}
                />
                <Radar
                  name="Target %"
                  dataKey="target"
                  stroke="#059669"
                  fill="#059669"
                  fillOpacity={0.14}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Tooltip contentStyle={EXEC_TOOLTIP_STYLE} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {role === 'student' ? (
          <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
            <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
              Weekly Focused Self-Study & Lab Hours
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Hours logged across reading library & CBT practice tests
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockSlice} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="studyHrGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D97706" />
                      <stop offset="100%" stopColor="#F59E0B" stopOpacity={0.7} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                  <XAxis dataKey="test" tick={{ fontSize: 12 }} stroke="#64748b" />
                  <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
                  <Tooltip formatter={(v) => `${v} hrs`} contentStyle={EXEC_TOOLTIP_STYLE} />
                  <Bar dataKey="studyHours" name="Study Hours" fill="url(#studyHrGrad)" radius={[7, 7, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
            <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base">
              Scholar Score & Grade Distribution
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Current term test bracket segmentation across batches
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
              <div className="h-56 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={GRADE_DISTRIBUTION}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={54}
                      outerRadius={84}
                      paddingAngle={4}
                    >
                      {GRADE_DISTRIBUTION.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => `${val}%`} contentStyle={EXEC_TOOLTIP_STYLE} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="font-display text-xl font-extrabold text-[#0B132B] dark:text-white tabular-nums">
                    81%
                  </span>
                  <span className="text-[10px] font-bold uppercase text-slate-400">75%+ Merit</span>
                </div>
              </div>
              <div className="space-y-2.5">
                {GRADE_DISTRIBUTION.map((g) => (
                  <div
                    key={g.name}
                    className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: g.color }} />
                      <span className="text-slate-700 dark:text-slate-300 font-semibold">{g.name}</span>
                    </div>
                    <span className="font-bold tabular-nums text-slate-900 dark:text-white">{g.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Schedule / Next Milestone Strip for Student & Parent */}
      {(role === 'student' || role === 'parent') && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => onNavigate('timetable')}
            className="text-left p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-blue-400 transition flex items-center gap-3.5 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">Next Scheduled Class</div>
              <div className="text-sm font-bold text-[#0B132B] dark:text-white">
                Electrodynamics • 03:30 PM
              </div>
            </div>
          </button>

          <button
            onClick={() => onNavigate('exams')}
            className="text-left p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-emerald-400 transition flex items-center gap-3.5 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-600/10 text-emerald-600 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">Latest Published CBT Score</div>
              <div className="text-sm font-bold text-[#0B132B] dark:text-white">
                95 / 100 • JEE Gauss Law
              </div>
            </div>
          </button>

          <button
            onClick={() => onNavigate('fees')}
            className="text-left p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-amber-400 transition flex items-center gap-3.5 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-600/10 text-amber-600 flex items-center justify-center shrink-0">
              <IndianRupee className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">Fee & GST Status</div>
              <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                {formatINR(primaryStudent.paidFee)} Paid • Verified
              </div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
