import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  Search,
  Download,
  Edit3,
  Eye,
  X,
  Phone,
  Mail,
  MapPin,
  IndianRupee,
  CalendarCheck,
  Award,
  Trash2,
} from 'lucide-react';
import { COURSES } from '../../data/mockData';
import { formatINR, getFeeStatus, downloadCSV } from '../../utils/format';

export default function StudentsModule({
  role,
  students,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  onNavigateTab,
  showToast,
}) {
  const [batchFilter, setBatchFilter] = useState('All');
  const [feeFilter, setFeeFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [admitOpen, setAdmitOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [profileTarget, setProfileTarget] = useState(null);

  const [admitForm, setAdmitForm] = useState({
    name: '',
    phone: '',
    parentName: '',
    parentPhone: '',
    email: '',
    address: 'Pune',
    bloodGroup: 'O+',
    courseId: COURSES[0].id,
    paidFee: '15000',
    nextDueDate: '2026-12-28',
  });

  const batches = ['All', ...new Set(students.map((s) => s.batch))];

  const filtered = students.filter((s) => {
    const mBatch = batchFilter === 'All' || s.batch === batchFilter;
    const fStatus = getFeeStatus(s.totalFee, s.paidFee, s.nextDueDate);
    const mFee = feeFilter === 'All' || fStatus === feeFilter;
    const mSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase()) ||
      s.parentName.toLowerCase().includes(search.toLowerCase());
    return mBatch && mFee && mSearch;
  });

  const handleExportCsv = () => {
    downloadCSV(
      'aarambh-students-roster.csv',
      ['Roll No', 'Student Name', 'Batch', 'Course', 'Phone', 'Parent Name', 'Parent Phone', 'Total Fee', 'Paid Fee', 'Balance', 'Attendance %', 'Avg Score %'],
      filtered.map((s) => [
        s.rollNo,
        s.name,
        s.batch,
        s.course,
        s.phone,
        s.parentName,
        s.parentPhone,
        s.totalFee,
        s.paidFee,
        Math.max(0, s.totalFee - s.paidFee),
        s.attendancePct,
        s.avgScore,
      ])
    );
    showToast(`Exported ${filtered.length} scholar records to CSV!`);
  };

  const handleAdmitSubmit = (e) => {
    e.preventDefault();
    const courseObj = COURSES.find((c) => c.id === admitForm.courseId) || COURSES[0];
    onAddStudent({
      name: admitForm.name,
      phone: admitForm.phone,
      parentName: admitForm.parentName,
      parentPhone: admitForm.parentPhone || admitForm.phone,
      email: admitForm.email || `${admitForm.name.toLowerCase().replace(/\s+/g, '.')}@aarambhscholars.in`,
      address: admitForm.address,
      bloodGroup: admitForm.bloodGroup,
      batch: courseObj.batchCode,
      course: courseObj.title,
      totalFee: courseObj.totalFee,
      paidFee: Math.min(courseObj.totalFee, Number(admitForm.paidFee) || 0),
      nextDueDate: admitForm.nextDueDate,
    });
    setAdmitOpen(false);
    setAdmitForm({
      name: '',
      phone: '',
      parentName: '',
      parentPhone: '',
      email: '',
      address: 'Pune',
      bloodGroup: 'O+',
      courseId: COURSES[0].id,
      paidFee: '15000',
      nextDueDate: '2026-12-28',
    });
    showToast(`${admitForm.name} admitted & added to ${courseObj.batchCode} roster!`);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    onUpdateStudent(editTarget.id, {
      name: editTarget.name,
      batch: editTarget.batch,
      phone: editTarget.phone,
      parentName: editTarget.parentName,
      parentPhone: editTarget.parentPhone,
      address: editTarget.address,
    });
    setEditTarget(null);
    showToast('Scholar details & batch allocation updated!');
  };

  // Batch stats summary cards
  const batchGroups = [...new Set(students.map((s) => s.batch))].map((b) => {
    const group = students.filter((s) => s.batch === b);
    const avgAtt = Math.round(group.reduce((a, s) => a + s.attendancePct, 0) / group.length);
    const avgScore = Math.round(group.reduce((a, s) => a + s.avgScore, 0) / group.length);
    return { batch: b, count: group.length, avgAtt, avgScore };
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
        <div>
          <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
            Students Directory & Batch Management
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Admit new students, transfer batches, inspect 360° scholar profiles, and export Excel-ready CSV rosters.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          {(role === 'admin' || role === 'teacher') && (
            <button
              onClick={() => setAdmitOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              <UserPlus className="w-4 h-4" /> Admit New Student
            </button>
          )}
        </div>
      </div>

      {/* Batch Capacity Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {batchGroups.map((bg) => (
          <button
            key={bg.batch}
            onClick={() => setBatchFilter(batchFilter === bg.batch ? 'All' : bg.batch)}
            className={`text-left p-3.5 rounded-2xl border transition ${
              batchFilter === bg.batch
                ? 'bg-blue-50 dark:bg-blue-950/30 border-blue-500 shadow-sm'
                : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <div className="font-mono text-xs font-bold" style={{ color: 'var(--color-accent)' }}>
              {bg.batch}
            </div>
            <div className="font-display text-lg font-extrabold text-slate-900 dark:text-white mt-0.5 tabular-nums">
              {bg.count} <span className="text-xs font-normal text-slate-500">/ 36</span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
              Att: {bg.avgAtt}% • Avg: {bg.avgScore}%
            </div>
          </button>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {batches.map((b) => (
            <button
              key={b}
              onClick={() => setBatchFilter(b)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                batchFilter === b
                  ? 'text-white border-transparent'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
              style={batchFilter === b ? { backgroundColor: 'var(--color-primary)' } : undefined}
            >
              {b}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={feeFilter}
            onChange={(e) => setFeeFilter(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
          >
            <option value="All">All Fee Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Partial">Partial</option>
            <option value="Overdue">Overdue</option>
          </select>

          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, roll no, parent..."
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
            />
          </div>
        </div>
      </div>

      {/* Roster Table */}
      <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4 font-bold">Scholar & Roll No</th>
                <th className="py-3.5 px-4 font-bold">Batch & Course</th>
                <th className="py-3.5 px-4 font-bold">Parent Contact</th>
                <th className="py-3.5 px-4 font-bold">Att / Score</th>
                <th className="py-3.5 px-4 font-bold">Fee Status</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm tabular-nums">
              {filtered.map((s) => {
                const status = getFeeStatus(s.totalFee, s.paidFee, s.nextDueDate);
                return (
                  <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 dark:text-white">{s.name}</div>
                      <div className="font-mono text-xs text-slate-500">{s.rollNo}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono px-2 py-0.5 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {s.batch}
                      </span>
                      <div className="text-[11px] text-slate-500 mt-0.5 truncate max-w-[180px]">{s.course}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">{s.parentName}</div>
                      <div className="text-[11px] text-slate-500">{s.parentPhone}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      <span className="font-bold text-emerald-600">{s.attendancePct}% Att</span>
                      <span className="text-slate-400 mx-1">•</span>
                      <span className="font-bold text-blue-600">{s.avgScore}% Avg</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          status === 'Paid'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : status === 'Overdue'
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                            : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-1.5">
                      <button
                        onClick={() => setProfileTarget(s)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="360° Profile"
                      >
                        <Eye className="w-3.5 h-3.5" /> 360°
                      </button>
                      {(role === 'admin' || role === 'teacher') && (
                        <>
                          <button
                            onClick={() => setEditTarget({ ...s })}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                            title="Edit / Transfer Batch"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          {role === 'admin' && (
                            <button
                              onClick={() => {
                                onDeleteStudent(s.id);
                                showToast(`Removed ${s.name} from active roster.`);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-500/10"
                              title="Archive Student"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADMIT NEW STUDENT MODAL */}
      {admitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="px-5 py-4 text-white flex items-center justify-between shrink-0" style={{ backgroundColor: 'var(--color-primary)' }}>
              <h3 className="font-display font-bold">Admit New Student to Roster</h3>
              <button onClick={() => setAdmitOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleAdmitSubmit} className="p-5 overflow-y-auto space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Student Full Name *</label>
                  <input
                    required
                    value={admitForm.name}
                    onChange={(e) => setAdmitForm({ ...admitForm, name: e.target.value })}
                    placeholder="e.g., Tanmay Kulkarni"
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Student Mobile *</label>
                  <input
                    required
                    value={admitForm.phone}
                    onChange={(e) => setAdmitForm({ ...admitForm, phone: e.target.value })}
                    placeholder="+91 98230 XXXXX"
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Parent / Guardian Name *</label>
                  <input
                    required
                    value={admitForm.parentName}
                    onChange={(e) => setAdmitForm({ ...admitForm, parentName: e.target.value })}
                    placeholder="e.g., Mr. Vivek Kulkarni"
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Parent WhatsApp</label>
                  <input
                    value={admitForm.parentPhone}
                    onChange={(e) => setAdmitForm({ ...admitForm, parentPhone: e.target.value })}
                    placeholder="+91 98230 XXXXX"
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Assign Course & Batch</label>
                <select
                  value={admitForm.courseId}
                  onChange={(e) => setAdmitForm({ ...admitForm, courseId: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title} ({c.batchCode} • {formatINR(c.totalFee)})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Initial Fee Paid (₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={admitForm.paidFee}
                    onChange={(e) => setAdmitForm({ ...admitForm, paidFee: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Next Installment Due</label>
                  <input
                    type="date"
                    value={admitForm.nextDueDate}
                    onChange={(e) => setAdmitForm({ ...admitForm, nextDueDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Confirm Admission & Generate Roll No
              </button>
            </form>
          </div>
        </div>
      )}

      {/* EDIT / TRANSFER BATCH MODAL */}
      {editTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <h3 className="font-display font-bold">Edit / Transfer Batch — {editTarget.rollNo}</h3>
              <button onClick={() => setEditTarget(null)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleEditSubmit} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Student Name</label>
                <input
                  required
                  value={editTarget.name}
                  onChange={(e) => setEditTarget({ ...editTarget, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Batch Code</label>
                <select
                  value={editTarget.batch}
                  onChange={(e) => setEditTarget({ ...editTarget, batch: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option>EVE-12-JEE</option>
                  <option>MORN-12-NEET</option>
                  <option>MORN-11-SCI</option>
                  <option>MORN-10A</option>
                  <option>WKND-CET-26</option>
                  <option>EVE-10-TOP</option>
                  <option>DAY-REP-26</option>
                  <option>WKND-OLY-26</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Student Phone</label>
                  <input
                    value={editTarget.phone}
                    onChange={(e) => setEditTarget({ ...editTarget, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Parent Phone</label>
                  <input
                    value={editTarget.parentPhone}
                    onChange={(e) => setEditTarget({ ...editTarget, parentPhone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* STUDENT 360 PROFILE DRAWER / MODAL */}
      {profileTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <div>
                <h3 className="font-display font-bold text-lg">{profileTarget.name}</h3>
                <p className="text-xs text-slate-300 font-mono">
                  {profileTarget.rollNo} • {profileTarget.batch} • Blood Group {profileTarget.bloodGroup}
                </p>
              </div>
              <button onClick={() => setProfileTarget(null)}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-3 gap-3 text-center tabular-nums">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-xl font-extrabold text-emerald-600">{profileTarget.attendancePct}%</div>
                  <div className="text-[11px] text-slate-500">Attendance</div>
                </div>
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <div className="text-xl font-extrabold text-blue-600">{profileTarget.avgScore}%</div>
                  <div className="text-[11px] text-slate-500">Avg Mock Score</div>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <div className="text-lg font-extrabold text-amber-600">
                    {formatINR(Math.max(0, profileTarget.totalFee - profileTarget.paidFee))}
                  </div>
                  <div className="text-[11px] text-slate-500">Pending Fee</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-slate-800/70 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-emerald-600" /> Scholar: {profileTarget.phone}</div>
                <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-blue-600" /> Parent: {profileTarget.parentPhone}</div>
                <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-amber-600" /> {profileTarget.email}</div>
                <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-rose-500" /> {profileTarget.address}</div>
              </div>

              <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs">
                <strong>Mentor Notes:</strong> {profileTarget.behavior.remarks}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  onClick={() => {
                    setProfileTarget(null);
                    onNavigateTab('fees');
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  <IndianRupee className="w-3.5 h-3.5" /> Open Fee Ledger
                </button>
                <button
                  onClick={() => {
                    setProfileTarget(null);
                    onNavigateTab('attendance');
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700"
                >
                  <CalendarCheck className="w-3.5 h-3.5" /> Attendance
                </button>
                <button
                  onClick={() => {
                    setProfileTarget(null);
                    onNavigateTab('tools');
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700"
                >
                  <Award className="w-3.5 h-3.5" /> ID Card & Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
