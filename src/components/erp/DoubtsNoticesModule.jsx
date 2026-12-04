import React, { useState } from 'react';
import {
  MessageCircleQuestion,
  BellRing,
  CheckCircle2,
  Send,
  Plus,
  X,
  Megaphone,
} from 'lucide-react';

export default function DoubtsNoticesModule({
  role,
  doubts,
  notices,
  onAddDoubt,
  onReplyDoubt,
  onAddNotice,
  showToast,
}) {
  const [doubtModal, setDoubtModal] = useState(false);
  const [noticeModal, setNoticeModal] = useState(false);
  const [doubtStatusFilter, setDoubtStatusFilter] = useState('All');
  const [doubtSubjectFilter, setDoubtSubjectFilter] = useState('All');
  const [noticePriorityFilter, setNoticePriorityFilter] = useState('All');
  const [replyText, setReplyText] = useState({});

  const filteredDoubts = doubts.filter((d) => {
    const mStatus = doubtStatusFilter === 'All' || d.status === doubtStatusFilter;
    const mSub = doubtSubjectFilter === 'All' || d.subject === doubtSubjectFilter;
    return mStatus && mSub;
  });
  const filteredNotices = notices.filter(
    (n) => noticePriorityFilter === 'All' || n.priority === noticePriorityFilter
  );
  const [doubtForm, setDoubtForm] = useState({ subject: 'Physics', title: '', detail: '' });
  const [noticeForm, setNoticeForm] = useState({
    title: '',
    date: '15 Dec 2026',
    priority: 'Important',
    audience: 'All Batches',
    body: '',
  });

  const handleDoubtSubmit = (e) => {
    e.preventDefault();
    onAddDoubt({
      student: role === 'student' ? 'Aarav Kulkarni' : 'Omkar Shinde',
      batch: 'EVE-12-JEE',
      ...doubtForm,
    });
    setDoubtModal(false);
    setDoubtForm({ subject: 'Physics', title: '', detail: '' });
    showToast('Doubt posted to 24x7 Faculty Mentor Queue!');
  };

  const handleNoticeSubmit = (e) => {
    e.preventDefault();
    onAddNotice(noticeForm);
    setNoticeModal(false);
    setNoticeForm({ title: '', date: '15 Dec 2026', priority: 'Important', audience: 'All Batches', body: '' });
    showToast('Digital Notice published to all portals!');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: 24x7 Doubt Solving Forum */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageCircleQuestion className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
              24x7 Doubt Solving Forum
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ask conceptual doubts anytime; faculty replies mark threads Resolved.
            </p>
          </div>
          <button
            onClick={() => setDoubtModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            <Plus className="w-4 h-4" /> Post New Doubt
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Open', 'Resolved'].map((st) => (
            <button
              key={st}
              onClick={() => setDoubtStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                doubtStatusFilter === st
                  ? 'text-white border-transparent'
                  : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
              style={doubtStatusFilter === st ? { backgroundColor: '#1D4ED8' } : undefined}
            >
              {st}
            </button>
          ))}
          <select
            value={doubtSubjectFilter}
            onChange={(e) => setDoubtSubjectFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
          >
            {['All', 'Physics', 'Chemistry', 'Mathematics', 'Biology'].map((sub) => (
              <option key={sub} value={sub}>{sub === 'All' ? 'All Subjects' : sub}</option>
            ))}
          </select>
        </div>

        <div className="space-y-4">
          {filteredDoubts.map((d) => (
            <div
              key={d.id}
              className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                    {d.subject}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {d.student} ({d.batch}) • {d.timestamp}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    d.status === 'Resolved'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {d.status === 'Resolved' && <CheckCircle2 className="w-3 h-3" />}
                  {d.status}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">{d.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{d.detail}</p>
              </div>

              {d.replies.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {d.replies.map((rep, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-xs sm:text-sm"
                    >
                      <div className="font-bold text-teal-700 dark:text-teal-300 text-xs mb-0.5">
                        {rep.author} ({rep.role})
                      </div>
                      <p className="text-slate-800 dark:text-slate-200">{rep.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {(role === 'admin' || role === 'teacher') && (
                <div className="flex gap-2 pt-2">
                  <input
                    value={replyText[d.id] || ''}
                    onChange={(e) => setReplyText({ ...replyText, [d.id]: e.target.value })}
                    placeholder="Type faculty explanation & mark Resolved..."
                    className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                  <button
                    onClick={() => {
                      const txt = (replyText[d.id] || '').trim();
                      if (!txt) return;
                      onReplyDoubt(d.id, {
                        author: role === 'admin' ? 'Prof. Rajesh Sharma' : 'Mrs. Priya Patil',
                        role: 'Faculty',
                        text: txt,
                      });
                      setReplyText({ ...replyText, [d.id]: '' });
                      showToast('Doubt answered & marked Resolved!');
                    }}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold text-white"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                  >
                    <Send className="w-3.5 h-3.5" /> Resolve
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right: Digital Notice Board */}
      <div className="lg:col-span-5 space-y-4">
        <div className="flex items-center justify-between bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <BellRing className="w-5 h-5 text-amber-500" />
              Digital Notice Board
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Exam dates, PTM & urgent circulars</p>
          </div>
          {(role === 'admin' || role === 'teacher') && (
            <button
              onClick={() => setNoticeModal(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-white"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <Megaphone className="w-3.5 h-3.5" /> New Notice
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'Urgent', 'Important', 'Info'].map((pr) => (
            <button
              key={pr}
              onClick={() => setNoticePriorityFilter(pr)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                noticePriorityFilter === pr
                  ? 'text-white border-transparent'
                  : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
              style={noticePriorityFilter === pr ? { backgroundColor: '#0B132B' } : undefined}
            >
              {pr}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredNotices.map((n) => (
            <div
              key={n.id}
              className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    n.priority === 'Urgent'
                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                      : n.priority === 'Important'
                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      : 'bg-teal-500/15 text-teal-600 dark:text-teal-400'
                  }`}
                >
                  {n.priority}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 tabular-nums">{n.date}</span>
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">{n.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{n.body}</p>
              <div className="text-[11px] font-semibold text-slate-500 pt-1">Audience: {n.audience}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Post Doubt Modal */}
      {doubtModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <h3 className="font-bold">Ask a Doubt to Faculty</h3>
              <button onClick={() => setDoubtModal(false)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleDoubtSubmit} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Subject</label>
                <select
                  value={doubtForm.subject}
                  onChange={(e) => setDoubtForm({ ...doubtForm, subject: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option>Physics</option>
                  <option>Chemistry</option>
                  <option>Mathematics</option>
                  <option>Biology</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Question Summary *</label>
                <input
                  required
                  value={doubtForm.title}
                  onChange={(e) => setDoubtForm({ ...doubtForm, title: e.target.value })}
                  placeholder="e.g., Sign convention in Lens Maker Formula"
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Details *</label>
                <textarea
                  rows={3}
                  required
                  value={doubtForm.detail}
                  onChange={(e) => setDoubtForm({ ...doubtForm, detail: e.target.value })}
                  placeholder="Explain where you got stuck..."
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Submit Doubt
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Publish Notice Modal */}
      {noticeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <h3 className="font-bold">Publish Digital Notice</h3>
              <button onClick={() => setNoticeModal(false)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleNoticeSubmit} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Notice Title *</label>
                <input
                  required
                  value={noticeForm.title}
                  onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                  placeholder="e.g., Holiday on Account of Makar Sankranti"
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Priority</label>
                  <select
                    value={noticeForm.priority}
                    onChange={(e) => setNoticeForm({ ...noticeForm, priority: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>Urgent</option>
                    <option>Important</option>
                    <option>Info</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Date</label>
                  <input
                    value={noticeForm.date}
                    onChange={(e) => setNoticeForm({ ...noticeForm, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Message *</label>
                <textarea
                  rows={3}
                  required
                  value={noticeForm.body}
                  onChange={(e) => setNoticeForm({ ...noticeForm, body: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Broadcast Notice
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
