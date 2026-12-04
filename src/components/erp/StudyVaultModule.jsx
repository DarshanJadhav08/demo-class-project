import React, { useState } from 'react';
import {
  FileText,
  Video,
  GitBranch,
  BookMarked,
  Bookmark,
  Eye,
  X,
  PlayCircle,
  Search,
  Plus,
} from 'lucide-react';

const TYPE_ICONS = {
  'PDF Notes': FileText,
  'Mind Map': GitBranch,
  'Video Lecture': Video,
  'PYQ Paper': BookMarked,
};

export default function StudyVaultModule({ role, resources, onToggleBookmark, onAddResource, showToast }) {
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [previewItem, setPreviewItem] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [newRes, setNewRes] = useState({
    title: '',
    subject: 'Physics',
    chapter: '',
    type: 'PDF Notes',
    durationOrPages: '12 Pages',
    highlights: '',
  });

  const subjects = ['All', ...new Set(resources.map((r) => r.subject))];
  const types = ['All', ...new Set(resources.map((r) => r.type))];

  const filtered = resources.filter((r) => {
    const mSub = subjectFilter === 'All' || r.subject === subjectFilter;
    const mType = typeFilter === 'All' || r.type === typeFilter;
    const mSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.chapter.toLowerCase().includes(search.toLowerCase());
    return mSub && mType && mSearch;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Digital Study Notes, Formula Sheets & Recorded Video Vault
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Curated JEE, NEET & Board chapter notes, mind maps, HD lecture backups, and solved PYQs.
          </p>
        </div>
        {(role === 'admin' || role === 'teacher') && onAddResource && (
          <button
            onClick={() => setUploadOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm shrink-0"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            <Plus className="w-4 h-4" /> Upload Note / Video
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setSubjectFilter(sub)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                subjectFilter === sub
                  ? 'text-white border-transparent'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
              style={subjectFilter === sub ? { backgroundColor: 'var(--color-primary)' } : undefined}
            >
              {sub}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
          >
            {types.map((tp) => (
              <option key={tp} value={tp}>{tp === 'All' ? 'All Formats' : tp}</option>
            ))}
          </select>

          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topic or chapter..."
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800"
            />
          </div>
        </div>
      </div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((res) => {
          const Icon = TYPE_ICONS[res.type] || FileText;
          return (
            <div
              key={res.id}
              className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {res.subject}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-teal-500/15 text-teal-600 dark:text-teal-400">
                        {res.type}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      {res.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {res.chapter} • {res.author} • {res.durationOrPages}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onToggleBookmark(res.id);
                    showToast(res.bookmarked ? 'Removed from bookmarks' : 'Saved to My Study Bookmarks!');
                  }}
                  className={`p-2 rounded-xl border transition ${
                    res.bookmarked
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-500'
                      : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700'
                  }`}
                  title="Bookmark Resource"
                >
                  <Bookmark className={`w-4 h-4 ${res.bookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setPreviewItem(res)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  {res.type === 'Video Lecture' ? <PlayCircle className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {res.type === 'Video Lecture' ? 'Watch Lecture Preview' : 'Open Study Sheet'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Preview Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <div>
                <h3 className="font-bold text-sm sm:text-base">{previewItem.title}</h3>
                <p className="text-xs text-slate-200">{previewItem.subject} • {previewItem.type} • {previewItem.author}</p>
              </div>
              <button onClick={() => setPreviewItem(null)}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-4">
              {previewItem.type === 'Video Lecture' && (
                <div className="aspect-video rounded-xl bg-slate-900 flex flex-col items-center justify-center text-white p-4 relative overflow-hidden">
                  <PlayCircle className="w-14 h-14 text-teal-400 mb-2" />
                  <div className="font-bold text-sm text-center">{previewItem.title}</div>
                  <div className="text-xs text-slate-400 mt-1">1080p HD Recorded Lecture • {previewItem.durationOrPages}</div>
                  <div className="w-3/4 h-1.5 rounded-full bg-slate-700 mt-4 overflow-hidden">
                    <div className="w-1/3 h-full bg-teal-400" />
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Key Formulas & Chapter Highlights
                </div>
                {previewItem.previewContent.map((line) => (
                  <p key={line} className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Resource Modal */}
      {uploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <h3 className="font-bold">Publish Study Note / Recorded Lecture</h3>
              <button onClick={() => setUploadOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onAddResource({
                  title: newRes.title,
                  subject: newRes.subject,
                  chapter: newRes.chapter,
                  type: newRes.type,
                  durationOrPages: newRes.durationOrPages,
                  author: role === 'admin' ? 'Prof. Rajesh Sharma' : 'Mrs. Priya Patil',
                  previewContent: newRes.highlights
                    .split('\n')
                    .map((s) => s.trim())
                    .filter(Boolean),
                });
                setUploadOpen(false);
                setNewRes({ title: '', subject: 'Physics', chapter: '', type: 'PDF Notes', durationOrPages: '12 Pages', highlights: '' });
                showToast('Resource published to Digital Study Vault!');
              }}
              className="p-5 space-y-3"
            >
              <div>
                <label className="block text-xs font-semibold mb-1">Resource Title *</label>
                <input
                  required
                  value={newRes.title}
                  onChange={(e) => setNewRes({ ...newRes, title: e.target.value })}
                  placeholder="e.g., Rotational Dynamics Formula Sheet"
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Subject</label>
                  <select
                    value={newRes.subject}
                    onChange={(e) => setNewRes({ ...newRes, subject: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>Physics</option>
                    <option>Chemistry</option>
                    <option>Mathematics</option>
                    <option>Biology</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Format</label>
                  <select
                    value={newRes.type}
                    onChange={(e) => setNewRes({ ...newRes, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>PDF Notes</option>
                    <option>Mind Map</option>
                    <option>Video Lecture</option>
                    <option>PYQ Paper</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Chapter *</label>
                  <input
                    required
                    value={newRes.chapter}
                    onChange={(e) => setNewRes({ ...newRes, chapter: e.target.value })}
                    placeholder="Ch 4: Rotation"
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Pages / Duration</label>
                  <input
                    value={newRes.durationOrPages}
                    onChange={(e) => setNewRes({ ...newRes, durationOrPages: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Key Formulas / Bullet Highlights *</label>
                <textarea
                  rows={3}
                  required
                  value={newRes.highlights}
                  onChange={(e) => setNewRes({ ...newRes, highlights: e.target.value })}
                  placeholder="Enter one highlight or formula per line..."
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Publish to Vault
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
