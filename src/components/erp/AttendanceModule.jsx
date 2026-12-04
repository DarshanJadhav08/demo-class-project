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
import {
  QrCode,
  CheckCheck,
  Search,
  MessageSquareWarning,
  X,
  Send,
  ScanLine,
  CheckCircle2,
  Clock,
  XCircle,
  Download,
  Calendar,
  RotateCcw,
} from 'lucide-react';
import { PARENT_ATTENDANCE_MONTHS } from '../../data/mockData';
import { downloadCSV } from '../../utils/format';

export default function AttendanceModule({ role = 'admin', students, onUpdateAttendance, onMarkAllPresent, showToast }) {
  const [selectedDate, setSelectedDate] = useState('2026-12-04');
  const [batchFilter, setBatchFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [qrMode, setQrMode] = useState(false);
  const [qrInput, setQrInput] = useState('ASA-10A-03');
  const [smsStudent, setSmsStudent] = useState(null);

  const primaryStudent = students[0];
  const batches = ['All', ...new Set(students.map((s) => s.batch))];

  const filtered = students.filter((s) => {
    const matchBatch = batchFilter === 'All' || s.batch === batchFilter;
    const matchStatus = statusFilter === 'All' || s.lastStatus === statusFilter;
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase());
    return matchBatch && matchStatus && matchSearch;
  });

  if (role === 'student' || role === 'parent') {
    return (
      <div className="space-y-6 animate-fade-up">
        <div
          className="rounded-3xl p-6 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ background: 'linear-gradient(135deg, #0B132B 0%, #164E63 60%, #059669 140%)' }}
        >
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/15 text-amber-300 mb-1.5">
              Biometric & Gate QR Verified
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold">
              {role === 'parent' ? `${primaryStudent.name}’s Attendance Record` : 'My Personal Attendance Analytics'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
              {primaryStudent.rollNo} • Batch {primaryStudent.batch} • Real-time SMS/WhatsApp Sync
            </p>
          </div>
          <div className="px-5 py-3 rounded-2xl bg-white/15 border border-white/20 backdrop-blur-md text-center tabular-nums">
            <div className="text-[11px] uppercase tracking-wider text-emerald-200 font-bold">Cumulative Rate</div>
            <div className="font-display text-3xl font-extrabold text-white">{primaryStudent.attendancePct}%</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-xs font-bold text-slate-500">Today’s Check-In Status</div>
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-extrabold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" /> {primaryStudent.lastStatus}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-xs font-bold text-slate-500">Classes Attended (6M)</div>
            <div className="font-display text-2xl font-extrabold text-[#0B132B] dark:text-white mt-1">146 / 154 Lectures</div>
          </div>
          <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-xs font-bold text-slate-500">Gate Punctuality Score</div>
            <div className="font-display text-2xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">98.2% On-Time</div>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <h3 className="font-display font-bold text-[#0B132B] dark:text-white text-sm sm:text-base mb-1">
            Monthly Attendance % vs Batch Average
          </h3>
          <p className="text-xs text-slate-500 mb-4">Verified July–December presence trend</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PARENT_ATTENDANCE_MONTHS} margin={{ top: 8, right: 10, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748b" />
                <YAxis domain={[70, 100]} tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip
                  formatter={(v) => `${v}%`}
                  contentStyle={{ borderRadius: '12px', backgroundColor: '#0B132B', color: '#fff', border: 'none', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="ward" name="Scholar Attendance %" fill="#059669" radius={[6, 6, 0, 0]} />
                <Bar dataKey="batchAvg" name="Batch Average %" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  }

  const presentCount = filtered.filter((s) => s.lastStatus === 'Present').length;
  const absentCount = filtered.filter((s) => s.lastStatus === 'Absent').length;
  const lateCount = filtered.filter((s) => s.lastStatus === 'Late').length;

  const handleQrCheckIn = (e) => {
    e.preventDefault();
    const target = students.find(
      (s) => s.rollNo.toLowerCase() === qrInput.trim().toLowerCase() || s.id.toLowerCase() === qrInput.trim().toLowerCase()
    );
    if (!target) {
      showToast('QR Roll No not found. Try ASA-10A-03 or STU-2601.');
      return;
    }
    onUpdateAttendance(target.id, 'Present');
    showToast(`QR Check-In verified for ${target.name} (${target.rollNo}) at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
  };

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Smart Daily Attendance & QR Pass System
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            1-click status toggle with live percentage recalculation & instant parent SMS/WhatsApp alerts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs">
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent font-semibold tabular-nums focus:outline-none"
            />
          </div>

          <button
            onClick={() => {
              const absentees = filtered.filter((s) => s.lastStatus === 'Absent');
              if (absentees.length === 0) {
                showToast('No absent scholars in current filter!');
                return;
              }
              showToast(`Bulk WhatsApp/SMS Absent Alerts sent to ${absentees.length} parents (${absentees.map((a) => a.name.split(' ')[0]).join(', ')})!`);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 hover:bg-rose-500/20"
          >
            <MessageSquareWarning className="w-4 h-4" />
            Notify All Absent ({absentCount})
          </button>

          <button
            onClick={() => {
              downloadCSV(
                `attendance-${selectedDate}.csv`,
                ['Date', 'Roll No', 'Student Name', 'Batch', 'Status', 'Cumulative %'],
                filtered.map((s) => [selectedDate, s.rollNo, s.name, s.batch, s.lastStatus, s.attendancePct])
              );
              showToast(`Exported attendance CSV for ${selectedDate}!`);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Download className="w-4 h-4" /> CSV
          </button>

          <button
            onClick={() => setQrMode(!qrMode)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition ${
              qrMode
                ? 'text-white border-transparent'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
            style={qrMode ? { backgroundColor: 'var(--color-primary)' } : undefined}
          >
            <QrCode className="w-4 h-4" />
            {qrMode ? 'Close QR Scanner' : 'QR Check-In'}
          </button>

          <button
            onClick={() => {
              onMarkAllPresent(batchFilter);
              showToast(`Marked all ${batchFilter === 'All' ? 'students' : batchFilter} Present for ${selectedDate}!`);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            <CheckCheck className="w-4 h-4" />
            Mark All Present
          </button>
        </div>
      </div>

      {/* Simulated QR Check-In Panel */}
      {qrMode && (
        <div className="rounded-2xl border-2 border-dashed p-5 bg-white dark:bg-[#111827] shadow-sm grid grid-cols-1 md:grid-cols-12 gap-5 items-center" style={{ borderColor: 'var(--color-accent)' }}>
          <div className="md:col-span-4 flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-slate-900 text-white flex flex-col items-center justify-center shrink-0 relative overflow-hidden">
              <QrCode className="w-11 h-11 text-teal-400" />
              <span className="text-[9px] uppercase tracking-wider text-slate-300 mt-0.5">Live QR</span>
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <ScanLine className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />
                Classroom Gate QR Terminal
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Scan student ID QR or pick a quick roll badge to simulate instant biometric/QR punch.
              </p>
            </div>
          </div>

          <form onSubmit={handleQrCheckIn} className="md:col-span-5 flex gap-2">
            <input
              value={qrInput}
              onChange={(e) => setQrInput(e.target.value)}
              placeholder="Enter Roll No (e.g., ASA-10A-03)"
              className="flex-1 px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-white shrink-0"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Verify Scan
            </button>
          </form>

          <div className="md:col-span-3 flex flex-wrap gap-1.5">
            {['ASA-10A-03', 'ASA-12J-05', 'ASA-11S-08'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setQrInput(code);
                  const found = students.find((s) => s.rollNo === code);
                  if (found) {
                    onUpdateAttendance(found.id, 'Present');
                    showToast(`QR Scan: ${found.name} marked Present!`);
                  }
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 hover:bg-teal-500/15 text-slate-700 dark:text-slate-300 tabular-nums"
              >
                Scan {code}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Summary & Filters */}
      <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4 shadow-xs space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          <div className="lg:col-span-6 flex flex-wrap gap-1.5">
            {batches.map((b) => (
              <button
                key={b}
                onClick={() => setBatchFilter(b)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  batchFilter === b
                    ? 'text-white border-transparent shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
                style={batchFilter === b ? { backgroundColor: 'var(--color-primary)' } : undefined}
              >
                {b}
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search scholar or roll no..."
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none"
            />
          </div>

          <div className="lg:col-span-3 flex items-center justify-end gap-1.5 text-xs font-bold tabular-nums">
            <button
              onClick={() => setStatusFilter(statusFilter === 'Present' ? 'All' : 'Present')}
              className={`px-2.5 py-1.5 rounded-lg transition ${statusFilter === 'Present' ? 'bg-emerald-600 text-white' : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'}`}
            >
              P: {presentCount}
            </button>
            <button
              onClick={() => setStatusFilter(statusFilter === 'Absent' ? 'All' : 'Absent')}
              className={`px-2.5 py-1.5 rounded-lg transition ${statusFilter === 'Absent' ? 'bg-rose-600 text-white' : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'}`}
            >
              A: {absentCount}
            </button>
            <button
              onClick={() => setStatusFilter(statusFilter === 'Late' ? 'All' : 'Late')}
              className={`px-2.5 py-1.5 rounded-lg transition ${statusFilter === 'Late' ? 'bg-amber-500 text-slate-950' : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'}`}
            >
              L: {lateCount}
            </button>
            {(batchFilter !== 'All' || statusFilter !== 'All' || search) && (
              <button
                onClick={() => {
                  setBatchFilter('All');
                  setStatusFilter('All');
                  setSearch('');
                }}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-600"
                title="Reset Filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Attendance Register Table */}
      <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3.5 px-4 font-bold">Roll No & Scholar</th>
                <th className="py-3.5 px-4 font-bold">Batch</th>
                <th className="py-3.5 px-4 font-bold">Cumulative %</th>
                <th className="py-3.5 px-4 font-bold">Today’s Status</th>
                <th className="py-3.5 px-4 font-bold text-right">Parent Alert</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900 dark:text-white">{s.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">{s.rollNo}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {s.batch}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 tabular-nums">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${s.attendancePct}%`,
                            backgroundColor: s.attendancePct >= 85 ? '#0D9488' : s.attendancePct >= 75 ? '#F59E0B' : '#E11D48',
                          }}
                        />
                      </div>
                      <span className="text-xs font-bold">{s.attendancePct}%</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-800 gap-1">
                      {[
                        { label: 'Present', icon: CheckCircle2, activeCls: 'bg-emerald-600 text-white' },
                        { label: 'Absent', icon: XCircle, activeCls: 'bg-rose-600 text-white' },
                        { label: 'Late', icon: Clock, activeCls: 'bg-amber-500 text-slate-950' },
                      ].map((opt) => {
                        const Icon = opt.icon;
                        const active = s.lastStatus === opt.label;
                        return (
                          <button
                            key={opt.label}
                            onClick={() => onUpdateAttendance(s.id, opt.label)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                              active ? opt.activeCls : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSmsStudent(s)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                        s.lastStatus === 'Absent'
                          ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <MessageSquareWarning className="w-3.5 h-3.5" />
                      SMS / WhatsApp
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SMS / WhatsApp Preview Modal */}
      {smsStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 bg-emerald-700 text-white flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm">WhatsApp / SMS Parent Alert Preview</h4>
                <p className="text-[11px] text-emerald-100">To: {smsStudent.parentName} ({smsStudent.parentPhone})</p>
              </div>
              <button onClick={() => setSmsStudent(null)} className="p-1 rounded-lg hover:bg-white/15">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                <p className="font-bold text-emerald-800 dark:text-emerald-300 mb-1">Aarambh Scholars Academy — Attendance Alert</p>
                <p>
                  Dear {smsStudent.parentName}, your ward <strong>{smsStudent.name}</strong> ({smsStudent.rollNo}, Batch {smsStudent.batch}) is marked{' '}
                  <strong className="uppercase">{smsStudent.lastStatus}</strong> for today’s lecture on 04 Dec 2026. Cumulative attendance: {smsStudent.attendancePct}%.
                </p>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setSmsStudent(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    showToast(`WhatsApp & SMS alert delivered to ${smsStudent.parentName}!`);
                    setSmsStudent(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send Instant Alert
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
