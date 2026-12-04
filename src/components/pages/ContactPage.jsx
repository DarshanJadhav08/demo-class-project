import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink, Send, Building2 } from 'lucide-react';
import SmartImage from '../SmartImage';
import { CAMPUS_LOCATIONS, COURSES } from '../../data/mockData';

export default function ContactPage({ onAddLead, onScheduleVisit, showToast }) {
  const [form, setForm] = useState({
    name: '',
    parentName: '',
    phone: '',
    center: CAMPUS_LOCATIONS[0].name,
    courseId: COURSES[0].id,
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const course = COURSES.find((c) => c.id === form.courseId) || COURSES[0];
    onAddLead({
      name: form.name,
      phone: form.phone,
      parentName: form.parentName || 'Parent Inquiry',
      courseInterest: course.title,
      batchCode: course.batchCode,
      feeEstimate: course.totalFee,
      source: `Contact Page (${form.center})`,
      stage: 'New Inquiry',
      notes: form.message || `Inquiry for ${form.center}`,
    });
    setForm({
      name: '',
      parentName: '',
      phone: '',
      center: CAMPUS_LOCATIONS[0].name,
      courseId: COURSES[0].id,
      message: '',
    });
    showToast('Inquiry submitted! Synced to Admin Admission CRM.');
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
            Contact & Study Centers
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Visit Our Pune Campuses or Request a Callback
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Walk in for career counseling, scholarship assessment registration, or a guided tour of our smart lecture halls and CBT testing labs.
          </p>
        </div>
      </section>

      {/* Campus Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <Building2 className="w-6 h-6" style={{ color: 'var(--color-accent)' }} />
            3 Academic Centers Across Pune
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CAMPUS_LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-slate-900">
                    <SmartImage
                      src={loc.photo}
                      alt={loc.name}
                      fallbackText={loc.name}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                    <span
                      className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold text-white"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    >
                      {loc.badge}
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 text-white font-extrabold text-lg">
                      {loc.name}
                    </div>
                  </div>

                  <div className="p-5 space-y-3 text-xs sm:text-sm">
                    <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                      <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                      <div>
                        <div className="font-semibold">{loc.address}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          Landmark: {loc.landmark}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                      <Clock className="w-4 h-4 shrink-0" style={{ color: 'var(--color-accent)' }} />
                      <span>{loc.timing}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                      <Phone className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span className="font-bold text-slate-800 dark:text-slate-200">{loc.phone}</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      {loc.facilities}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center gap-2.5">
                  <button
                    onClick={() => onScheduleVisit(loc)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  >
                    Schedule Campus Visit
                  </button>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Map <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form + Helpline Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Direct Admissions Helpline
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Speak directly with our academic counselors for batch timings, scholarship eligibility, or hostel/library support.
              </p>
              <div className="space-y-3 text-sm tabular-nums pt-2">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">+91 20 2565 4400</div>
                    <div className="text-xs text-slate-500">Mon–Sun • 7:30 AM to 8:30 PM</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">admissions@sankalpscholars.in</div>
                    <div className="text-xs text-slate-500">24-hour response guarantee</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Headquarters: FC Road, Pune</div>
                    <div className="text-xs text-slate-500">Wisdom Square, Opposite Fergusson College Gate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Send an Admission Inquiry
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-5">
                Your inquiry syncs immediately with our Admission CRM Pipeline.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Student Name *</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g., Soham Kulkarni"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Parent Name</label>
                    <input
                      value={form.parentName}
                      onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                      placeholder="e.g., Mrs. Snehal Kulkarni"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Mobile / WhatsApp *</label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Preferred Center</label>
                    <select
                      value={form.center}
                      onChange={(e) => setForm({ ...form, center: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    >
                      {CAMPUS_LOCATIONS.map((c) => <option key={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Course Interest</label>
                  <select
                    value={form.courseId}
                    onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    {COURSES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Message / Questions</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Ask about batch schedules, SSAT scholarship test, or hostel tie-ups..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white shadow-md hover:opacity-95"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  <Send className="w-4 h-4" /> Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
