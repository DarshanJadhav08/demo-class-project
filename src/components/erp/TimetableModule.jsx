import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, Plus, X, Trash2 } from 'lucide-react';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const COLOR_STYLES = {
  indigo: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-700 dark:text-indigo-300',
  teal: 'bg-teal-500/10 border-teal-500/30 text-teal-700 dark:text-teal-300',
  amber: 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300',
  emerald: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
  rose: 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300',
};

export default function TimetableModule({ role, timetable, onAddClass, onDeleteClass, showToast }) {
  const [batchFilter, setBatchFilter] = useState('All');
  const [teacherFilter, setTeacherFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    day: 'Thu',
    time: '06:00 – 07:30',
    subject: 'Extra Doubt Clinic (Physics)',
    batch: 'EVE-12-JEE',
    room: 'Smart Hall 202',
    teacher: 'Prof. Rajesh Sharma',
    color: 'teal',
  });

  const batches = ['All', ...new Set(timetable.map((t) => t.batch))];
  const teachers = ['All', ...new Set(timetable.map((t) => t.teacher))];

  const filtered = timetable.filter((item) => {
    const mBatch = batchFilter === 'All' || item.batch === batchFilter;
    const mTeacher = teacherFilter === 'All' || item.teacher === teacherFilter;
    return mBatch && mTeacher;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddClass(form);
    setModalOpen(false);
    showToast(`Extra / Rescheduled class added on ${form.day} (${form.batch})!`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Interactive Weekly Timetable & Batch Allocation
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Color-coded Monday–Saturday schedule filterable by batch & faculty.
          </p>
        </div>

        {(role === 'admin' || role === 'teacher') && (
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm shrink-0"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            <Plus className="w-4 h-4" />
            Reschedule / Extra Class
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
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

        <select
          value={teacherFilter}
          onChange={(e) => setTeacherFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
        >
          {teachers.map((tc) => (
            <option key={tc} value={tc}>
              {tc === 'All' ? 'All Faculty Mentors' : tc}
            </option>
          ))}
        </select>
      </div>

      {/* Mon-Sat Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {DAYS.map((day) => {
          const daySlots = filtered.filter((s) => s.day === day);
          return (
            <div
              key={day}
              className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4 shadow-sm"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="font-extrabold text-sm flex items-center gap-2 text-slate-900 dark:text-white">
                  <Calendar className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />
                  {day}day
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 tabular-nums">
                  {daySlots.length} Sessions
                </span>
              </div>

              <div className="space-y-2.5">
                {daySlots.length === 0 ? (
                  <p className="text-xs text-slate-400 italic py-4 text-center">No lectures matching filter.</p>
                ) : (
                  daySlots.map((slot) => (
                    <div
                      key={slot.id}
                      className={`p-3.5 rounded-xl border ${COLOR_STYLES[slot.color] || COLOR_STYLES.indigo}`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-bold text-xs sm:text-sm">{slot.subject}</span>
                        <div className="flex items-center gap-1">
                          <span className="px-2 py-0.5 rounded-md bg-white/70 dark:bg-slate-900/60 text-[10px] font-bold">
                            {slot.batch}
                          </span>
                          {(role === 'admin' || role === 'teacher') && onDeleteClass && (
                            <button
                              onClick={() => {
                                onDeleteClass(slot.id);
                                showToast(`Removed ${slot.subject} (${slot.day}) from schedule.`);
                              }}
                              className="p-1 rounded hover:bg-rose-500/20 text-rose-600"
                              title="Cancel / Remove Lecture"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] opacity-90 tabular-nums mt-1.5">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {slot.time}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {slot.room}</span>
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {slot.teacher}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Reschedule Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <h3 className="font-bold">Schedule Extra / Rescheduled Lecture</h3>
              <button onClick={() => setModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Day</label>
                  <select
                    value={form.day}
                    onChange={(e) => setForm({ ...form, day: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    {DAYS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Time Slot</label>
                  <input
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Subject / Topic</label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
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
                    <option>MORN-10A</option>
                    <option>MORN-11-SCI</option>
                    <option>EVE-12-JEE</option>
                    <option>WKND-CET-26</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Room</label>
                  <input
                    required
                    value={form.room}
                    onChange={(e) => setForm({ ...form, room: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Faculty</label>
                <select
                  value={form.teacher}
                  onChange={(e) => setForm({ ...form, teacher: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option>Prof. Rajesh Sharma</option>
                  <option>Dr. Kavita Deshpande</option>
                  <option>Prof. Vikramaditya Rao</option>
                  <option>Mrs. Priya Patil</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Add to Weekly Schedule
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
