import React, { useState } from 'react';
import {
  IdCard,
  Printer,
  CalendarClock,
  Star,
  QrCode,
  GraduationCap,
  CheckCircle2,
  FileBadge,
} from 'lucide-react';

export default function StudentToolsModule({
  students,
  ptmSlots,
  onBookPtmSlot,
  showToast,
}) {
  const [selectedId, setSelectedId] = useState(students[0]?.id);
  const [cardMode, setCardMode] = useState('idcard'); // idcard | hallticket
  const student = students.find((s) => s.id === selectedId) || students[0];

  const renderStars = (count) => (
    <div className="flex items-center gap-0.5 text-amber-400">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`w-3.5 h-3.5 ${n <= count ? 'fill-current' : 'text-slate-300 dark:text-slate-700'}`} />
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Selector Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm no-print">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Digital ID Card, Hall Ticket, PTM Booker & Progress Report
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Select any scholar to auto-generate printable smart ID cards, exam hall tickets, and holistic PTM reports.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.rollNo})
              </option>
            ))}
          </select>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            <Printer className="w-4 h-4" /> Print / Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Digital ID Card & Hall Ticket Generator */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between no-print">
            <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
              <IdCard className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
              ID Card / Hall Ticket Generator
            </h3>
            <div className="flex gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800 text-xs font-bold">
              <button
                onClick={() => setCardMode('idcard')}
                className={`px-2.5 py-1 rounded-lg ${cardMode === 'idcard' ? 'bg-white dark:bg-slate-900 shadow-sm' : ''}`}
              >
                ID Card
              </button>
              <button
                onClick={() => setCardMode('hallticket')}
                className={`px-2.5 py-1 rounded-lg ${cardMode === 'hallticket' ? 'bg-white dark:bg-slate-900 shadow-sm' : ''}`}
              >
                Hall Ticket
              </button>
            </div>
          </div>

          {cardMode === 'idcard' ? (
            /* SMART STUDENT ID CARD */
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700 bg-white text-slate-900 max-w-sm mx-auto">
              <div
                className="px-5 py-4 text-white flex items-center justify-between"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-6 h-6 text-teal-300" />
                  <div>
                    <div className="font-extrabold text-sm tracking-wide">AARAMBH SCHOLARS ACADEMY</div>
                    <div className="text-[10px] text-slate-200">ACADEMIC SESSION 2026–27</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/15">SCHOLAR</span>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-20 h-24 rounded-xl flex flex-col items-center justify-center text-white font-extrabold text-xl shrink-0 shadow-inner"
                    style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))' }}
                  >
                    {student.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                    <span className="text-[9px] font-medium mt-1 opacity-80">PHOTO</span>
                  </div>

                  <div className="min-w-0 space-y-1">
                    <h4 className="font-extrabold text-base text-slate-900 truncate">{student.name}</h4>
                    <div className="text-xs font-bold tabular-nums" style={{ color: 'var(--color-accent)' }}>
                      Roll: {student.rollNo}
                    </div>
                    <div className="text-xs text-slate-600 font-semibold">Batch: {student.batch}</div>
                    <div className="text-[11px] text-slate-500 truncate">{student.course}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] tabular-nums">
                  <div>
                    <span className="text-slate-400 block">Emergency Contact</span>
                    <span className="font-bold text-slate-800">{student.parentPhone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Blood Group / Campus</span>
                    <span className="font-bold text-slate-800">{student.bloodGroup} • Pune FC Rd</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <div className="text-[10px] text-slate-500">
                    <div>Valid Till: 31 May 2027</div>
                    <div className="font-semibold text-slate-700">Director Verified Pass</div>
                  </div>
                  <div className="p-1.5 rounded-lg border border-slate-200 bg-white">
                    <QrCode className="w-11 h-11 text-slate-900" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* EXAM HALL TICKET */
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white text-slate-900 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                    Aarambh CBT Mega Mock Admit Card
                  </div>
                  <h4 className="font-extrabold text-base text-slate-900">Winter Assessment Exam 2026</h4>
                </div>
                <FileBadge className="w-7 h-7 text-indigo-900" />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
                <div><span className="text-slate-500">Candidate:</span> <strong>{student.name}</strong></div>
                <div><span className="text-slate-500">Seat / Roll:</span> <strong>{student.rollNo}</strong></div>
                <div><span className="text-slate-500">Exam Date:</span> <strong>08 Dec 2026</strong></div>
                <div><span className="text-slate-500">Reporting:</span> <strong>07:45 AM</strong></div>
                <div className="col-span-2"><span className="text-slate-500">Center:</span> <strong>CBT Lab 3, Wisdom Square, FC Road</strong></div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                <span>Carry scientific calculator only if permitted. QR scan mandatory at gate.</span>
                <QrCode className="w-9 h-9 shrink-0 ml-2 text-slate-900" />
              </div>
            </div>
          )}
        </div>

        {/* Right: Holistic Progress Report Card + PTM Slot Booker */}
        <div className="lg:col-span-7 space-y-5">
          {/* Holistic Behavior & Progress Report Card */}
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Holistic Progress & Behavior Report Card
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {student.name} • {student.batch} • Guardian: {student.parentName}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 tabular-nums">
                Avg Score: {student.avgScore}% • Att: {student.attendancePct}%
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Classroom Discipline</div>
                {renderStars(student.behavior.discipline)}
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Homework Consistency</div>
                {renderStars(student.behavior.homework)}
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Concept Clarity</div>
                {renderStars(student.behavior.clarity)}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              <span className="font-bold">Faculty Mentor Evaluation:</span> {student.behavior.remarks}
            </div>
          </div>

          {/* 15-Min PTM Slot Booker */}
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 no-print">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <CalendarClock className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
                Parent-Teacher Meeting (PTM) 15-Min Slot Booker
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Reserve a 1-on-1 faculty consultation slot for Saturday, 12 Dec 2026.
              </p>
            </div>

            <div className="space-y-2.5">
              {ptmSlots.map((slot) => {
                const isBooked = Boolean(slot.bookedBy);
                return (
                  <div
                    key={slot.id}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white tabular-nums">
                        {slot.time} • {slot.faculty}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {slot.room} {isBooked ? `• Reserved by ${slot.bookedBy}` : '• Available'}
                      </div>
                    </div>

                    {isBooked ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Booked
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          onBookPtmSlot(slot.id, `${student.parentName} (${student.name.split(' ')[0]})`);
                          showToast(`PTM slot ${slot.time} booked with ${slot.faculty}!`);
                        }}
                        className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95"
                        style={{ backgroundColor: 'var(--color-accent)' }}
                      >
                        Book 15-Min Slot
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
