import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  UserCheck,
  BookOpen,
  Users,
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { APP_ENV } from '../config/env';

const ROLE_CARDS = [
  {
    id: 'admin',
    title: 'Admin (Institute Director)',
    shortTitle: 'Admin',
    user: 'Prof. Rajesh Sharma (Director)',
    email: APP_ENV.adminEmail,
    desc: 'Revenue & P&L graphs, fee collection, batch attendance velocity, and Admission CRM.',
    icon: ShieldCheck,
    color: '#1D4ED8',
  },
  {
    id: 'teacher',
    title: 'Teacher (Senior Faculty)',
    shortTitle: 'Teacher',
    user: 'Mrs. Priya Patil (Lead Chemistry)',
    email: APP_ENV.teacherEmail,
    desc: 'Smart QR/manual attendance, subject mastery analytics, marks entry, and doubt queue.',
    icon: UserCheck,
    color: '#059669',
  },
  {
    id: 'student',
    title: 'Student (Enrolled Scholar)',
    shortTitle: 'Student',
    user: 'Aarav Kulkarni (EVE-12-JEE)',
    email: APP_ENV.studentEmail,
    desc: 'Mock score progression graph, subject radar, live MCQ quiz, study vault, and digital ID.',
    icon: BookOpen,
    color: '#D97706',
  },
  {
    id: 'parent',
    title: 'Parent (Guardian Portal)',
    shortTitle: 'Parent',
    user: 'Mr. Milind Kulkarni (Parent)',
    email: APP_ENV.parentEmail,
    desc: 'Ward attendance & marks trend, GST fee receipts, mentor remarks, and PTM slot booking.',
    icon: Users,
    color: '#0F766E',
  },
];

export default function LoginModal({ open, onClose, currentRole, onLoginRole }) {
  const [selectedRole, setSelectedRole] = useState(currentRole || 'admin');
  const [password, setPassword] = useState(APP_ENV.erpDemoPasscode);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (open && currentRole) {
      setSelectedRole(currentRole);
      setErrorMsg('');
    }
  }, [open, currentRole]);

  if (!open) return null;

  const activeCard = ROLE_CARDS.find((r) => r.id === selectedRole) || ROLE_CARDS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.trim() !== APP_ENV.erpDemoPasscode) {
      setErrorMsg('Invalid access passcode. Use configured ERP passcode.');
      return;
    }
    setErrorMsg('');
    onLoginRole(selectedRole);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
      <div className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-fade-up">
        <div
          className="px-6 py-5 flex items-center justify-between text-white relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0B132B 0%, #172554 60%, #1D4ED8 130%)',
          }}
        >
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-amber-300 mb-1">
              <Sparkles className="w-3 h-3" /> 1-Click Stakeholder Access
            </span>
            <h3 className="font-display font-bold text-lg sm:text-xl">
              Aarambh ERP Multi-Role Portal Login
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Choose Admin, Teacher, Student, or Parent to open their tailored live cockpit
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition relative z-10"
            aria-label="Close login modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {ROLE_CARDS.map((card) => {
              const Icon = card.icon;
              const isSelected = selectedRole === card.id;
              return (
                <button
                  type="button"
                  key={card.id}
                  onClick={() => setSelectedRole(card.id)}
                  onDoubleClick={() => {
                    onLoginRole(card.id);
                    onClose();
                  }}
                  className={`relative p-4 rounded-2xl border text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-2 shadow-lg bg-blue-50/70 dark:bg-blue-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700 hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                  }`}
                  style={isSelected ? { borderColor: card.color } : undefined}
                >
                  {isSelected && (
                    <span
                      className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
                      style={{ backgroundColor: card.color }}
                    >
                      <CheckCircle2 className="w-3 h-3" /> Selected
                    </span>
                  )}
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm"
                      style={{ backgroundColor: card.color }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 pr-12">
                      <div className="font-display font-bold text-xs sm:text-sm text-[#0B132B] dark:text-white truncate">
                        {card.title}
                      </div>
                      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                        {card.user}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {card.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Demo Email / Portal ID
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  value={activeCard.email}
                  readOnly
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Demo Passcode (Auto-Filled)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                />
              </div>
              {errorMsg && (
                <p className="text-[11px] font-semibold text-rose-600 mt-1">{errorMsg}</p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Tip: Double-click any role card for instant 1-step login.
            </span>
            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-lg hover:opacity-95 transition"
                style={{ backgroundColor: activeCard.color }}
              >
                Open {activeCard.shortTitle} Portal
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
