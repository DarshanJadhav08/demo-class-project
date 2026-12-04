import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import {
  Calculator,
  X,
  Layers,
  BadgeCheck,
  User,
  Users,
  Phone,
  Building2,
  Clock,
  BookOpen,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import SmartImage from './SmartImage';
import PublicFooter from './PublicFooter';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ResultsPage from './pages/ResultsPage';
import AboutCentersPage from './pages/AboutCentersPage';
import { COURSES } from '../data/mockData';
import { formatINR } from '../utils/format';
import { WhatsAppIcon, buildWhatsAppEnquiryUrl } from './WhatsAppButton';

export default function PublicWebsite({
  t,
  onOpenLogin,
  onAddLead,
  demoModalOpen,
  setDemoModalOpen,
  showToast,
}) {
  const navigate = useNavigate();
  const [syllabusCourse, setSyllabusCourse] = useState(null);
  const [proofTopper, setProofTopper] = useState(null);
  const [visitCampus, setVisitCampus] = useState(null);
  const [calcModalOpen, setCalcModalOpen] = useState(false);

  const [demoForm, setDemoForm] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    studentClass: 'Std 11 Science',
    center: 'FC Road Flagship Campus',
    courseId: COURSES[0].id,
    preferredSlot: 'Morning Batch (7:30 AM)',
  });

  const [visitForm, setVisitForm] = useState({
    name: '',
    phone: '',
    date: '2026-12-08',
    slot: '11:00 AM – 12:00 PM',
  });

  const [calcCourseId, setCalcCourseId] = useState(COURSES[0].id);
  const [prevPercent, setPrevPercent] = useState(92);
  const [installments, setInstallments] = useState(2);

  const selectedCalcCourse = COURSES.find((c) => c.id === calcCourseId) || COURSES[0];
  const scholarshipPct =
    prevPercent >= 95 ? 40 : prevPercent >= 90 ? 25 : prevPercent >= 85 ? 15 : prevPercent >= 75 ? 10 : 0;
  const discountAmount = Math.round((selectedCalcCourse.totalFee * scholarshipPct) / 100);
  const netPayable = selectedCalcCourse.totalFee - discountAmount;
  const perInstallment = Math.round(netPayable / installments);

  const openDemoForCourse = (courseId) => {
    if (courseId) setDemoForm((prev) => ({ ...prev, courseId }));
    setDemoModalOpen(true);
  };

  const handleBookDemoSubmit = (e) => {
    e.preventDefault();
    const courseObj = COURSES.find((c) => c.id === demoForm.courseId) || COURSES[0];
    onAddLead({
      name: demoForm.studentName,
      phone: demoForm.phone,
      parentName: demoForm.parentName || 'Parent Inquiry',
      courseInterest: courseObj.title,
      batchCode: courseObj.batchCode,
      feeEstimate: courseObj.totalFee,
      source: 'Website Demo Form',
      stage: 'New Inquiry',
      notes: `${demoForm.studentClass} • ${demoForm.center} • Slot: ${demoForm.preferredSlot}`,
    });
    setDemoModalOpen(false);
    setDemoForm({
      studentName: '',
      parentName: '',
      phone: '',
      studentClass: 'Std 11 Science',
      center: 'FC Road Flagship Campus',
      courseId: COURSES[0].id,
      preferredSlot: 'Morning Batch (7:30 AM)',
    });
    showToast('Course enquiry submitted! Lead synced to Admin CRM Pipeline.');
  };

  const handleCampusVisitSubmit = (e) => {
    e.preventDefault();
    onAddLead({
      name: visitForm.name,
      phone: visitForm.phone,
      parentName: 'Campus Visit',
      courseInterest: `Campus Tour — ${visitCampus.name}`,
      batchCode: 'EVE-12-JEE',
      feeEstimate: 64000,
      source: 'Campus Visit Scheduler',
      stage: 'New Inquiry',
      notes: `Scheduled visit at ${visitCampus.name} on ${visitForm.date} (${visitForm.slot})`,
    });
    setVisitCampus(null);
    setVisitForm({ name: '', phone: '', date: '2026-12-08', slot: '11:00 AM – 12:00 PM' });
    showToast(`Campus visit scheduled for ${visitCampus.name}!`);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAFC] dark:bg-[#090D16] text-[#334155] dark:text-[#CBD5E1]">
      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                t={t}
                onExploreErp={() => navigate('/erp/overview')}
                onOpenDemo={openDemoForCourse}
                onOpenCalc={() => setCalcModalOpen(true)}
                onOpenSyllabus={setSyllabusCourse}
                onVerifyTopper={setProofTopper}
                onAddLead={onAddLead}
                showToast={showToast}
              />
            }
          />
          <Route
            path="/courses"
            element={
              <ServicesPage
                onOpenSyllabus={setSyllabusCourse}
                onOpenDemo={openDemoForCourse}
                onOpenCalc={() => setCalcModalOpen(true)}
              />
            }
          />
          <Route
            path="/results"
            element={<ResultsPage onVerifyTopper={setProofTopper} />}
          />
          <Route
            path="/about"
            element={
              <AboutCentersPage
                onOpenDemo={openDemoForCourse}
                onExploreErp={() => navigate('/erp/overview')}
                onScheduleVisit={setVisitCampus}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <PublicFooter
        onOpenLogin={onOpenLogin}
        onAddLead={onAddLead}
        showToast={showToast}
      />

      {/* SYLLABUS & BATCH DETAILS MODAL */}
      {syllabusCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div
              className="px-6 py-4 flex items-center justify-between text-white shrink-0"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <div>
                <h3 className="font-display font-bold text-lg">{syllabusCourse.title}</h3>
                <p className="text-xs text-slate-200">
                  Batch {syllabusCourse.batchCode} • {syllabusCourse.duration} • {syllabusCourse.eligibility}
                </p>
              </div>
              <button onClick={() => setSyllabusCourse(null)} className="p-1.5 rounded-lg hover:bg-white/15">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/70 border border-[#E2E8F0] dark:border-slate-700 text-xs tabular-nums">
                <div>
                  <div className="text-[#64748B] dark:text-slate-400">Tuition Fee</div>
                  <div className="font-bold text-sm text-[#0B132B] dark:text-white">{formatINR(syllabusCourse.feeBreakdown.tuition)}</div>
                </div>
                <div>
                  <div className="text-[#64748B] dark:text-slate-400">Study Modules</div>
                  <div className="font-bold text-sm text-[#0B132B] dark:text-white">{formatINR(syllabusCourse.feeBreakdown.material)}</div>
                </div>
                <div>
                  <div className="text-[#64748B] dark:text-slate-400">CBT Test Series</div>
                  <div className="font-bold text-sm text-[#0B132B] dark:text-white">{formatINR(syllabusCourse.feeBreakdown.testSeries)}</div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-display font-bold text-sm flex items-center gap-2 text-[#0B132B] dark:text-white">
                  <Layers className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />
                  Subject-Wise Syllabus & Module Plan
                </h4>
                {syllabusCourse.syllabus.map((sec) => (
                  <div
                    key={sec.subject}
                    className="p-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/50"
                  >
                    <div className="font-bold text-sm text-[#0B132B] dark:text-white mb-2">{sec.subject}</div>
                    <div className="flex flex-wrap gap-2">
                      {sec.modules.map((m) => (
                        <span
                          key={m}
                          className="px-2.5 py-1 rounded-lg text-xs bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-[#334155] dark:text-slate-300"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOPPER SCORECARD / RESULT PROOF MODAL */}
      {proofTopper && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div
              className="px-6 py-4 text-white flex items-center justify-between"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="font-display font-bold text-base">Official Verified Result Proof</h3>
                  <p className="text-[11px] text-slate-300 font-mono">
                    {proofTopper.rollCode} • Year {proofTopper.year}
                  </p>
                </div>
              </div>
              <button onClick={() => setProofTopper(null)} className="p-1 rounded-lg hover:bg-white/15">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-center gap-4">
                <SmartImage
                  src={proofTopper.photo}
                  alt={proofTopper.name}
                  fallbackText={proofTopper.name}
                  className="w-16 h-16 rounded-2xl object-cover object-top shrink-0"
                />
                <div>
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{proofTopper.exam}</div>
                  <h4 className="font-display text-lg font-extrabold text-[#0B132B] dark:text-white">{proofTopper.name}</h4>
                  <div className="text-sm font-bold tabular-nums" style={{ color: 'var(--color-accent)' }}>
                    {proofTopper.rankProof}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 overflow-hidden">
                <div className="px-4 py-2 bg-[#F8FAFC] dark:bg-slate-800/80 text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Subject-Wise Marks Breakdown
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {proofTopper.scorecard.map((row) => (
                    <div key={row.subject} className="px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm tabular-nums">
                      <span className="font-semibold text-[#334155] dark:text-slate-300">{row.subject}</span>
                      <span className="font-extrabold text-[#0B132B] dark:text-white">{row.marks}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300">
                <strong>Verification Summary:</strong> {proofTopper.verifiedNote} Admitted to{' '}
                <strong>{proofTopper.college}</strong> (Batch <span className="font-mono">{proofTopper.batch}</span>).
              </div>
            </div>
          </div>
        </div>
      )}

      {/* JOIN COURSE / ENROLLMENT ENQUIRY MODAL */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-md">
          <div className="w-full max-w-3xl rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-fade-up max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12">
            {/* Left Executive Summary Panel */}
            <div
              className="md:col-span-5 p-6 text-white flex flex-col justify-between gap-6 relative overflow-hidden"
              style={{
                background:
                  'linear-gradient(155deg, #0B132B 0%, #172554 58%, var(--color-accent) 145%)',
              }}
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10 pointer-events-none" />
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/15 border border-white/20 text-amber-300">
                    <Sparkles className="w-3 h-3" /> 2026–27 Admissions
                  </span>
                  <button
                    onClick={() => setDemoModalOpen(false)}
                    className="md:hidden p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
                    aria-label="Close enquiry form"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg leading-snug">
                      Admission & Demo Enquiry
                    </h3>
                    <p className="text-[11px] text-slate-300">Aarambh Scholars Academy</p>
                  </div>
                </div>

                {(() => {
                  const chosen = COURSES.find((c) => c.id === demoForm.courseId) || COURSES[0];
                  return (
                    <div className="p-4 rounded-2xl bg-slate-950/45 border border-white/15 backdrop-blur-md space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        <span>Selected Program</span>
                        <span className="font-mono text-white">{chosen.batchCode}</span>
                      </div>
                      <div className="font-display font-bold text-sm leading-snug text-white">
                        {chosen.title}
                      </div>
                      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs tabular-nums">
                        <span className="text-slate-300">Annual Fee</span>
                        <span className="font-display font-extrabold text-base text-emerald-300">
                          {formatINR(chosen.totalFee)}
                        </span>
                      </div>
                    </div>
                  );
                })()}

                <ul className="space-y-2.5 text-xs text-slate-200">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>3-Day Free Classroom & CBT Lab Trial</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>ASAT Merit Scholarship up to 40% Off</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>15-Min Callback by Senior Counselor</span>
                  </li>
                </ul>
              </div>

              <div className="pt-3 border-t border-white/15 text-[11px] text-slate-300 space-y-1 relative z-10 tabular-nums">
                <div className="font-bold text-white">Direct Academic Helpline</div>
                <div>+91 20 2565 4400 • FC Road HQ, Pune</div>
              </div>
            </div>

            {/* Right Interactive Form Panel */}
            <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-5">
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#0B132B] dark:text-white">
                      Book Your Demo Seat & Fee Brochure
                    </h4>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                      Enquiries sync directly to the Admin Admission CRM for priority scheduling.
                    </p>
                  </div>
                  <button
                    onClick={() => setDemoModalOpen(false)}
                    className="hidden md:flex p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    aria-label="Close enquiry modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleBookDemoSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1.5">
                        Student Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <input
                          required
                          value={demoForm.studentName}
                          onChange={(e) => setDemoForm({ ...demoForm, studentName: e.target.value })}
                          placeholder="e.g., Vedant Mane"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1.5">
                        Parent / Guardian Name
                      </label>
                      <div className="relative">
                        <Users className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <input
                          value={demoForm.parentName}
                          onChange={(e) => setDemoForm({ ...demoForm, parentName: e.target.value })}
                          placeholder="e.g., Mr. Rajesh Mane"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1.5">
                        Mobile / WhatsApp Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <input
                          required
                          type="tel"
                          value={demoForm.phone}
                          onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                          placeholder="+91 98220 XXXXX"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 tabular-nums focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1.5">
                        Current Class / Target
                      </label>
                      <select
                        value={demoForm.studentClass}
                        onChange={(e) => setDemoForm({ ...demoForm, studentClass: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none focus:border-blue-500"
                      >
                        <option>Std 8 Foundation</option>
                        <option>Std 9 Foundation</option>
                        <option>Std 10 Board / Olympiad</option>
                        <option>Std 11 Science</option>
                        <option>Std 12 Science</option>
                        <option>JEE / NEET Repeater</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1.5">
                      Select Course Program
                    </label>
                    <div className="relative">
                      <BookOpen className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <select
                        value={demoForm.courseId}
                        onChange={(e) => setDemoForm({ ...demoForm, courseId: e.target.value })}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none focus:border-blue-500"
                      >
                        {COURSES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title} ({formatINR(c.totalFee)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1.5">
                        Preferred Campus
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <select
                          value={demoForm.center}
                          onChange={(e) => setDemoForm({ ...demoForm, center: e.target.value })}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none focus:border-blue-500"
                        >
                          <option>FC Road Flagship Campus</option>
                          <option>Kothrud Academic Hub</option>
                          <option>Viman Nagar Study Center</option>
                          <option>Live Hybrid Online</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B132B] dark:text-slate-200 mb-1.5">
                        Demo Batch Slot
                      </label>
                      <div className="relative">
                        <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        <select
                          value={demoForm.preferredSlot}
                          onChange={(e) => setDemoForm({ ...demoForm, preferredSlot: e.target.value })}
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none focus:border-blue-500"
                        >
                          <option>Morning Batch (7:30 AM)</option>
                          <option>Afternoon Integrated (3:30 PM)</option>
                          <option>Sunday ASAT + Demo (10:00 AM)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-white shadow-lg hover:opacity-95 active:scale-[0.99] transition"
                        style={{ backgroundColor: 'var(--color-accent)' }}
                      >
                        Reserve Demo Seat
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <a
                        href={buildWhatsAppEnquiryUrl({
                          studentName: demoForm.studentName,
                          courseTitle: (COURSES.find((c) => c.id === demoForm.courseId) || COURSES[0]).title,
                          center: demoForm.center,
                          phone: demoForm.phone,
                        })}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#1EBE5B] shadow-lg active:scale-[0.99] transition"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        WhatsApp Enquiry
                      </a>
                    </div>
                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B] dark:text-slate-400">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Zero-spam academic counseling • Instant WhatsApp confirmation</span>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCHEDULE CAMPUS VISIT MODAL */}
      {visitCampus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div
              className="px-5 py-4 text-white flex items-center justify-between"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <div>
                <h3 className="font-display font-bold">Schedule Campus Visit</h3>
                <p className="text-xs text-slate-300">{visitCampus.name}</p>
              </div>
              <button onClick={() => setVisitCampus(null)} className="p-1 rounded-lg hover:bg-white/15">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCampusVisitSubmit} className="p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold mb-1">Visitor / Parent Name *</label>
                <input
                  required
                  value={visitForm.name}
                  onChange={(e) => setVisitForm({ ...visitForm, name: e.target.value })}
                  placeholder="e.g., Mr. Aditya Joshi"
                  className="w-full px-3 py-2 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Mobile Number *</label>
                <input
                  required
                  value={visitForm.phone}
                  onChange={(e) => setVisitForm({ ...visitForm, phone: e.target.value })}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3 py-2 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 tabular-nums"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Visit Date</label>
                  <input
                    type="date"
                    value={visitForm.date}
                    onChange={(e) => setVisitForm({ ...visitForm, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Time Slot</label>
                  <select
                    value={visitForm.slot}
                    onChange={(e) => setVisitForm({ ...visitForm, slot: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700"
                  >
                    <option>11:00 AM – 12:00 PM</option>
                    <option>04:00 PM – 05:00 PM</option>
                    <option>06:00 PM – 07:00 PM</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Confirm Campus Tour
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FEE & SCHOLARSHIP CALCULATOR MODAL */}
      {calcModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div
              className="px-5 py-4 flex items-center justify-between text-white"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <h3 className="font-display font-bold flex items-center gap-2">
                <Calculator className="w-4 h-4" />
                Instant Fee & Merit Scholarship Calculator
              </h3>
              <button onClick={() => setCalcModalOpen(false)} className="p-1 rounded-lg hover:bg-white/15">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Choose Program</label>
                <select
                  value={calcCourseId}
                  onChange={(e) => setCalcCourseId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700"
                >
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.id}>{c.title} ({formatINR(c.totalFee)})</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Last Exam / ASAT Score Percentage</span>
                  <span className="tabular-nums font-bold" style={{ color: 'var(--color-accent)' }}>
                    {prevPercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={99}
                  value={prevPercent}
                  onChange={(e) => setPrevPercent(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
                <div className="flex justify-between text-[11px] text-[#64748B]">
                  <span>50%</span>
                  <span>85% (15% Off)</span>
                  <span>95%+ (40% Off)</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Installment Plan</label>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setInstallments(n)}
                      className={`py-2 rounded-xl text-xs font-bold border ${
                        installments === n
                          ? 'text-white border-transparent'
                          : 'bg-[#F8FAFC] dark:bg-slate-800 border-[#E2E8F0] dark:border-slate-700'
                      }`}
                      style={installments === n ? { backgroundColor: 'var(--color-accent)' } : undefined}
                    >
                      {n === 1 ? '1-Time Pay' : `${n} Installments`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/80 border border-[#E2E8F0] dark:border-slate-700 space-y-2 text-sm tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#64748B] dark:text-slate-400">Standard Program Fee</span>
                  <span className="font-semibold text-[#0B132B] dark:text-white">{formatINR(selectedCalcCourse.totalFee)}</span>
                </div>
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Merit Scholarship ({scholarshipPct}% Off)</span>
                  <span className="font-bold">- {formatINR(discountAmount)}</span>
                </div>
                <div className="pt-2 border-t border-[#E2E8F0] dark:border-slate-700 flex justify-between text-base font-extrabold text-[#0B132B] dark:text-white">
                  <span>Net Payable Fee</span>
                  <span style={{ color: 'var(--color-accent)' }}>{formatINR(netPayable)}</span>
                </div>
                <div className="text-xs text-[#64748B] dark:text-slate-400 text-right">
                  {installments} × {formatINR(perInstallment)} per installment
                </div>
              </div>

              <button
                onClick={() => {
                  setCalcModalOpen(false);
                  openDemoForCourse(calcCourseId);
                }}
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                Lock {scholarshipPct}% Scholarship & Book Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
