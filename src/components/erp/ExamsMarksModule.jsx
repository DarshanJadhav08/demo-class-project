import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  Award,
  Plus,
  Download,
  Send,
  X,
  Trophy,
  CheckCircle2,
  Search,
} from 'lucide-react';
import { downloadCSV } from '../../utils/format';

export default function ExamsMarksModule({
  role,
  students,
  tests,
  onCreateTest,
  onUpdateTestMark,
  onPublishTest,
  showToast,
}) {
  const [batchFilter, setBatchFilter] = useState('All');
  const [search, setSearch] = useState('');
  const filteredTests = batchFilter === 'All' ? tests : tests.filter((t) => t.batch === batchFilter);
  const [selectedTestId, setSelectedTestId] = useState(tests[0]?.id);
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({
    title: '',
    subject: 'Physics',
    batch: 'EVE-12-JEE',
    maxMarks: 100,
    date: '2026-12-06',
  });

  const activeTest = filteredTests.find((t) => t.id === selectedTestId) || filteredTests[0] || tests[0];

  const batchStudents = activeTest
    ? students.filter((s) => activeTest.batch === 'All' || s.batch === activeTest.batch)
    : [];

  // Rank students by marks descending
  const rankedRows = [...batchStudents]
    .map((s) => {
      const score = activeTest?.marks?.[s.id] ?? 0;
      const pct = Math.round((score / Math.max(1, activeTest?.maxMarks || 100)) * 100);
      return { ...s, testScore: score, testPct: pct };
    })
    .filter(
      (r) =>
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.rollNo.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.testScore - a.testScore);

  const avgScore =
    rankedRows.length > 0
      ? Math.round(rankedRows.reduce((a, r) => a + r.testScore, 0) / rankedRows.length)
      : 0;
  const highestScore = rankedRows[0]?.testScore ?? 0;

  const handleCreate = (e) => {
    e.preventDefault();
    const newId = onCreateTest({
      ...form,
      maxMarks: Number(form.maxMarks) || 100,
    });
    setSelectedTestId(newId);
    setCreateOpen(false);
    setForm({ title: '', subject: 'Physics', batch: 'EVE-12-JEE', maxMarks: 100, date: '2026-12-06' });
    showToast('New Weekly Test created! Ready for marks entry.');
  };

  const handleExport = () => {
    if (!activeTest) return;
    downloadCSV(
      `${activeTest.title.replace(/\s+/g, '-').toLowerCase()}-marks.csv`,
      ['Rank', 'Roll No', 'Student Name', 'Batch', 'Marks Obtained', 'Max Marks', 'Percentage %'],
      rankedRows.map((r, i) => [
        i + 1,
        r.rollNo,
        r.name,
        r.batch,
        r.testScore,
        activeTest.maxMarks,
        r.testPct,
      ])
    );
    showToast(`Exported ${activeTest.title} marksheet CSV!`);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
        <div>
          <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
            Weekly Tests, Marks Entry & Auto-Ranker
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Enter student test marks inline, auto-compute batch ranks, export marksheets, and push scorecards to parents.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Download className="w-4 h-4" /> Export Marksheet
          </button>
          {(role === 'admin' || role === 'teacher') && (
            <button
              onClick={() => setCreateOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              <Plus className="w-4 h-4" /> Create Weekly Test
            </button>
          )}
        </div>
      </div>

      {/* Test Selector & Summary */}
      {activeTest && (
        <>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {['All', ...new Set(tests.map((t) => t.batch))].map((b) => (
                <button
                  key={b}
                  onClick={() => setBatchFilter(b)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                    batchFilter === b
                      ? 'text-white border-transparent'
                      : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                  style={batchFilter === b ? { backgroundColor: '#1D4ED8' } : undefined}
                >
                  {b === 'All' ? 'All Batches' : b}
                </button>
              ))}
              {filteredTests.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTestId(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition text-left ${
                    activeTest.id === t.id
                      ? 'text-white border-transparent shadow-sm'
                      : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                  style={activeTest.id === t.id ? { backgroundColor: 'var(--color-primary)' } : undefined}
                >
                  <div>{t.title}</div>
                  <div className="text-[10px] opacity-80 font-mono">
                    {t.batch} • {t.subject} • {t.date}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 tabular-nums">
              <div className="relative w-48">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter scholar..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
                />
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-xs">
                <span className="text-slate-500">Highest: </span>
                <strong className="text-emerald-600">{highestScore}/{activeTest.maxMarks}</strong>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-xs">
                <span className="text-slate-500">Batch Avg: </span>
                <strong className="text-blue-600">{avgScore}/{activeTest.maxMarks}</strong>
              </div>
              {(role === 'admin' || role === 'teacher') && (
                <button
                  onClick={() => {
                    onPublishTest(activeTest.id);
                    showToast(`Published "${activeTest.title}" & sent WhatsApp scorecards to ${rankedRows.length} parents!`);
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm ${
                    activeTest.published ? 'bg-emerald-600' : ''
                  }`}
                  style={!activeTest.published ? { backgroundColor: 'var(--color-accent)' } : undefined}
                >
                  {activeTest.published ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Published to Parents
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Publish & Notify Parents
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Batch Score Visual Chart */}
          {rankedRows.length > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <h3 className="font-display font-bold text-sm text-[#0B132B] dark:text-white mb-3">
                Score Leaderboard Graph — {activeTest.title}
              </h3>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rankedRows.map((r) => ({ name: r.name.split(' ')[0], score: r.testScore }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#64748b" />
                    <YAxis domain={[0, activeTest.maxMarks]} tick={{ fontSize: 11 }} stroke="#64748b" />
                    <Tooltip contentStyle={{ borderRadius: '12px', backgroundColor: '#0B132B', color: '#fff', border: 'none', fontSize: '12px' }} />
                    <Bar dataKey="score" name="Marks Obtained" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Marks Register Table */}
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-[11px] uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-4 font-bold">Batch Rank</th>
                    <th className="py-3.5 px-4 font-bold">Scholar & Roll No</th>
                    <th className="py-3.5 px-4 font-bold">Marks (Out of {activeTest.maxMarks})</th>
                    <th className="py-3.5 px-4 font-bold">Percentage</th>
                    <th className="py-3.5 px-4 font-bold">Performance Tier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm tabular-nums">
                  {rankedRows.map((row, idx) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                            idx === 0
                              ? 'bg-amber-400 text-slate-950'
                              : idx === 1
                              ? 'bg-slate-200 text-slate-900'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {idx === 0 && <Trophy className="w-3.5 h-3.5" />}
                          #{idx + 1}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 dark:text-white">{row.name}</div>
                        <div className="font-mono text-xs text-slate-500">{row.rollNo}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        {role === 'admin' || role === 'teacher' ? (
                          <input
                            type="number"
                            min={0}
                            max={activeTest.maxMarks}
                            value={row.testScore}
                            onChange={(e) =>
                              onUpdateTestMark(
                                activeTest.id,
                                row.id,
                                Math.min(activeTest.maxMarks, Math.max(0, Number(e.target.value) || 0))
                              )
                            }
                            className="w-24 px-3 py-1.5 rounded-lg text-sm font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                          />
                        ) : (
                          <span className="font-bold">{row.testScore}</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-bold">{row.testPct}%</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            row.testPct >= 85
                              ? 'bg-emerald-500/15 text-emerald-600'
                              : row.testPct >= 70
                              ? 'bg-blue-500/15 text-blue-600'
                              : 'bg-amber-500/15 text-amber-600'
                          }`}
                        >
                          {row.testPct >= 85 ? 'Topper Band' : row.testPct >= 70 ? 'On Track' : 'Needs Doubt Clinic'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* CREATE TEST MODAL */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <h3 className="font-display font-bold">Create New Weekly Test / CBT Mock</h3>
              <button onClick={() => setCreateOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleCreate} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Test Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., Sunday Minor Test-09"
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Batch</label>
                  <select
                    value={form.batch}
                    onChange={(e) => setForm({ ...form, batch: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>EVE-12-JEE</option>
                    <option>MORN-10A</option>
                    <option>MORN-11-SCI</option>
                    <option>MORN-12-NEET</option>
                    <option>WKND-CET-26</option>
                    <option>All</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Subject</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>Physics</option>
                    <option>Chemistry</option>
                    <option>Mathematics</option>
                    <option>Biology</option>
                    <option>Full PCM / PCB</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Max Marks</label>
                  <input
                    type="number"
                    required
                    min={10}
                    value={form.maxMarks}
                    onChange={(e) => setForm({ ...form, maxMarks: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Exam Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Create Test Register
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
