import React, { useState } from 'react';
import {
  UserPlus,
  ArrowRight,
  CheckCircle2,
  Phone,
  Plus,
  X,
  Sparkles,
} from 'lucide-react';
import { COURSES } from '../../data/mockData';
import { formatINR } from '../../utils/format';

const STAGES = ['New Inquiry', 'Demo Attended', 'Follow-up', 'Admitted'];

export default function AdmissionCrmModule({
  leads,
  onAddLead,
  onAdvanceLead,
  onConvertLead,
  showToast,
}) {
  const [newModal, setNewModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    parentName: '',
    courseId: COURSES[0].id,
    source: 'Walk-in Reception',
    notes: '',
  });

  const handleCreate = (e) => {
    e.preventDefault();
    const course = COURSES.find((c) => c.id === form.courseId) || COURSES[0];
    onAddLead({
      name: form.name,
      phone: form.phone,
      parentName: form.parentName || 'Guardian',
      courseInterest: course.title,
      batchCode: course.batchCode,
      feeEstimate: course.totalFee,
      source: form.source,
      stage: 'New Inquiry',
      notes: form.notes || 'Walk-in counseling completed.',
    });
    setNewModal(false);
    setForm({ name: '', phone: '', parentName: '', courseId: COURSES[0].id, source: 'Walk-in Reception', notes: '' });
    showToast('New walk-in lead added to CRM Pipeline!');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5" style={{ color: 'var(--color-highlight)' }} />
            Lead & Admission CRM Pipeline
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Track inquiries from Demo → Follow-up → Admitted and convert to enrolled student in 1 click.
          </p>
        </div>

        <button
          onClick={() => setNewModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm shrink-0"
          style={{ backgroundColor: 'var(--color-accent)' }}
        >
          <Plus className="w-4 h-4" /> Add Walk-In Lead
        </button>
      </div>

      {/* Kanban Pipeline Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {STAGES.map((stage) => {
          const stageLeads = leads.filter((l) => l.stage === stage);
          const pipelineValue = stageLeads.reduce((a, l) => a + l.feeEstimate, 0);
          return (
            <div
              key={stage}
              className="rounded-2xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3.5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between px-1">
                <div>
                  <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white">
                    {stage}
                  </h3>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    Value: {formatINR(pipelineValue)}
                  </div>
                </div>
                <span className="w-6 h-6 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs font-bold tabular-nums">
                  {stageLeads.length}
                </span>
              </div>

              <div className="space-y-3">
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-bold text-sm text-slate-900 dark:text-white">{lead.name}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{lead.parentName}</div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                        {lead.batchCode}
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                      {lead.courseInterest}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 tabular-nums">
                      <Phone className="w-3 h-3" /> {lead.phone} • {lead.source}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/70 p-2 rounded-lg">
                      {lead.notes}
                    </p>

                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {stage !== 'Admitted' ? (
                        <>
                          <button
                            onClick={() => {
                              onAdvanceLead(lead.id);
                              showToast(`Moved ${lead.name} to next CRM stage!`);
                            }}
                            className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                          >
                            Next Stage <ArrowRight className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => {
                              onConvertLead(lead);
                              showToast(`${lead.name} converted to Enrolled Student & added to Roster!`);
                            }}
                            className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-white"
                            style={{ backgroundColor: 'var(--color-accent)' }}
                          >
                            <UserPlus className="w-3 h-3" /> Convert
                          </button>
                        </>
                      ) : (
                        <div className="w-full inline-flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Enrolled in Roster
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Lead Modal */}
      {newModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ backgroundColor: 'var(--color-primary)' }}>
              <h3 className="font-bold">Add New Admission Inquiry</h3>
              <button onClick={() => setNewModal(false)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleCreate} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Student Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Parent Name</label>
                  <input
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Phone *</label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Course Interest</label>
                <select
                  value={form.courseId}
                  onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  {COURSES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Counselor Notes</label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Create Lead Card
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
