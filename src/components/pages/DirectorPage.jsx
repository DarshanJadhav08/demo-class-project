import React, { useState } from 'react';
import { Quote, Award, Clock, Send, CheckCircle2 } from 'lucide-react';
import SmartImage from '../SmartImage';
import { DIRECTOR_PROFILE } from '../../data/mockData';

export default function DirectorPage({ onAddLead, showToast }) {
  const [form, setForm] = useState({ name: '', phone: '', topic: '1-on-1 Academic Counseling', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddLead({
      name: form.name,
      phone: form.phone,
      parentName: 'Director Desk Request',
      courseInterest: form.topic,
      batchCode: 'EVE-12-JEE',
      feeEstimate: 118000,
      source: 'Director Counseling Form',
      stage: 'New Inquiry',
      notes: form.message || 'Requested direct mentorship session with Prof. Sharma.',
    });
    setSubmitted(true);
    setForm({ name: '', phone: '', topic: '1-on-1 Academic Counseling', message: '' });
    showToast('Appointment request sent to Prof. Rajesh Sharma’s office!');
  };

  return (
    <div className="animate-fade-up">
      {/* Banner */}
      <section className="bg-[#0F172A] text-white py-12 lg:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white mb-3"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            Director’s Desk
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Leadership & Academic Philosophy
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Meet the founder behind Sankalp Scholars Academy’s 14-year track record in IIT-JEE, NEET, and Board excellence.
          </p>
        </div>
      </section>

      {/* Main Profile + Counseling Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Portrait Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg">
              <div className="h-[380px] sm:h-[420px] bg-slate-900">
                <SmartImage
                  src={DIRECTOR_PROFILE.photo}
                  alt={DIRECTOR_PROFILE.name}
                  fallbackText={DIRECTOR_PROFILE.name}
                  fallbackSub="IIT Bombay • Director"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 space-y-3">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {DIRECTOR_PROFILE.name}
                </h2>
                <p className="text-sm font-bold" style={{ color: 'var(--color-accent)' }}>
                  {DIRECTOR_PROFILE.title}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {DIRECTOR_PROFILE.credentials}
                </p>
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <Clock className="w-4 h-4 shrink-0 text-emerald-500" />
                  <span>{DIRECTOR_PROFILE.officeHours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Message + Metrics + Appointment Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border-l-4" style={{ borderColor: 'var(--color-accent)' }}>
                <Quote className="w-6 h-6 mb-2 opacity-60" style={{ color: 'var(--color-accent)' }} />
                <p className="text-base sm:text-lg font-semibold italic text-slate-800 dark:text-slate-100 leading-relaxed">
                  “{DIRECTOR_PROFILE.quote}”
                </p>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {DIRECTOR_PROFILE.bio.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {DIRECTOR_PROFILE.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60"
                  >
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {h.value}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{h.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Book Appointment with Director */}
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                <Award className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
                Request 1-on-1 Counseling with Prof. Sharma
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                Parents & students can book an academic roadmap discussion before admission.
              </p>

              {submitted ? (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  Request received! Director’s office will confirm your FC Road / Online slot shortly.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Student / Parent Name *"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    />
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Mobile Number *"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                    />
                  </div>
                  <select
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <option>1-on-1 Academic Counseling</option>
                    <option>JEE vs. MHT-CET Stream Guidance</option>
                    <option>SSAT Merit Scholarship Review</option>
                  </select>
                  <textarea
                    rows={2}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share student’s current class and target exam..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  >
                    <Send className="w-4 h-4" /> Request Counseling Slot
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
