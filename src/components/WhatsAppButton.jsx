import React, { useState } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { COURSES } from '../data/mockData';
import { APP_ENV } from '../config/env';

export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.345.612 4.633 1.773 6.652L2.667 29.333l6.854-1.797A13.28 13.28 0 0 0 16.002 29.333C23.36 29.333 29.333 23.36 29.333 16c0-7.36-5.973-13.333-13.331-13.333Zm7.742 18.88c-.324.91-1.91 1.744-2.642 1.852-.694.104-1.573.148-2.539-.16-.585-.186-1.334-.436-2.297-.852-4.041-1.744-6.682-5.822-6.883-6.09-.202-.268-1.644-2.186-1.644-4.17 0-1.984 1.04-2.96 1.409-3.362.37-.402.805-.503 1.073-.503.268 0 .536.003.771.014.247.012.578-.094.904.688.324.782 1.106 2.704 1.204 2.902.098.198.163.43.033.698-.13.268-.195.434-.39.668-.195.235-.41.525-.586.705-.195.195-.398.406-.171.796.228.39 1.011 1.668 2.171 2.704 1.491 1.331 2.748 1.744 3.138 1.94.39.195.617.162.845-.098.228-.26.976-1.138 1.236-1.529.26-.39.52-.325.878-.195.357.13 2.275 1.073 2.665 1.268.39.195.65.293.748.455.098.163.098.944-.226 1.854Z" />
    </svg>
  );
}

export function buildWhatsAppEnquiryUrl({ studentName = '', courseTitle = 'JEE / NEET / MHT-CET', center = 'FC Road Pune', phone = '' }) {
  const lines = [
    `Hello ${APP_ENV.appName},`,
    `I would like to enquire about *${courseTitle}* (2026–27 Admissions).`,
    studentName ? `Student Name: ${studentName}` : null,
    phone ? `Contact: ${phone}` : null,
    center ? `Preferred Center: ${center}` : null,
    'Please share batch timings, ASAT scholarship & demo class details.',
  ].filter(Boolean);
  return `https://wa.me/${APP_ENV.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export default function FloatingWhatsAppWidget({ onOpenDemo }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [courseTitle, setCourseTitle] = useState(COURSES[0].title);

  return (
    <div className="relative flex flex-col items-end no-print">
      {open && (
        <div className="mb-3 w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-fade-up">
          <div className="px-4 py-3.5 bg-[#075E54] text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-sm">24 Hours WhatsApp Support</div>
                <div className="text-[10px] text-emerald-200">24×7 Admission & Doubt Desk • Fast Reply</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-white/15"
              aria-label="Close WhatsApp widget"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-slate-700 dark:text-slate-300">
              <Sparkles className="w-3.5 h-3.5 inline text-emerald-600 mr-1" />
              Ask about 2026–27 batches, fees, or free 3-day demo lecture directly on WhatsApp!
            </div>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Student Name (optional)"
              className="w-full px-3 py-2 rounded-xl text-xs bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none"
            />

            <select
              value={courseTitle}
              onChange={(e) => setCourseTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 focus:outline-none"
            >
              {COURSES.map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>

            <a
              href={buildWhatsAppEnquiryUrl({ studentName: name, courseTitle })}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#25D366] hover:bg-[#1EBE5B] shadow-md transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Send Enquiry on WhatsApp
            </a>

            {onOpenDemo && (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenDemo();
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <Send className="w-3.5 h-3.5" /> Open Full Enquiry Form
              </button>
            )}
          </div>
        </div>
      )}

      <div className="relative flex items-center justify-center">
        {/* Smooth Dual Outward Wave Rings */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] pointer-events-none animate-wa-wave"
          aria-hidden="true"
        />
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] pointer-events-none animate-wa-wave-delay"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="WhatsApp 24 Hours Support"
          title="WhatsApp 24 Hours Support"
          className="relative w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-2xl flex items-center justify-center hover:-translate-y-1 active:scale-95 transition-all duration-300"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
