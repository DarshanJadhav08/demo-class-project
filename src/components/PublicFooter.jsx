import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, MapPin, Phone, Mail, Send } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { APP_ENV } from '../config/env';

export default function PublicFooter({
  onOpenLogin,
  onAddLead,
  showToast,
}) {
  const [callbackPhone, setCallbackPhone] = useState('');
  const navigate = useNavigate();

  const go = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFooterCallback = (e) => {
    e.preventDefault();
    if (!callbackPhone.trim()) return;
    onAddLead({
      name: 'Prospect Callback',
      phone: callbackPhone,
      parentName: 'Website Footer Inquiry',
      courseInterest: '2026–27 Admissions Brochure',
      batchCode: 'MORN-10A',
      feeEstimate: 28000,
      source: 'Footer Callback Box',
      stage: 'New Inquiry',
      notes: 'Requested fee brochure & counseling call.',
    });
    setCallbackPhone('');
    showToast('Callback requested! Counselor will connect within 15 minutes.');
  };

  return (
    <footer
      className="text-slate-300 pt-14 pb-24 sm:pb-12 border-t border-slate-800/80"
      style={{
        background: 'linear-gradient(180deg, var(--color-primary) 0%, #060A17 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo
              subtitle="Est. 2012 • Pune, Maharashtra"
              badgeText={null}
              inverted
            />
            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              Premier coaching academy for JEE Main & Advanced, NEET UG, MHT-CET, and Class 8–12 Board & Olympiad preparation backed by a live parent ERP ecosystem.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" /> ISO 9001:2015 Academic Quality Certified
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display font-bold text-white text-sm">Routed Pages</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => go('/')} className="hover:text-white transition">Home</button></li>
              <li><button onClick={() => go('/courses')} className="hover:text-white transition">Courses</button></li>
              <li><button onClick={() => go('/results')} className="hover:text-white transition">Results & Rankers</button></li>
              <li><button onClick={() => go('/about')} className="hover:text-white transition">About & Centers</button></li>
              <li><button onClick={() => go('/erp/overview')} className="hover:text-white transition">ERP Portal</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display font-bold text-white text-sm">Programs</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => go('/courses')} className="hover:text-white transition">JEE Main & Advanced</button></li>
              <li><button onClick={() => go('/courses')} className="hover:text-white transition">NEET UG Medical</button></li>
              <li><button onClick={() => go('/courses')} className="hover:text-white transition">MHT-CET Crash & Regular</button></li>
              <li><button onClick={() => go('/courses')} className="hover:text-white transition">Class 11–12 Boards</button></li>
              <li><button onClick={onOpenLogin} className="hover:text-white transition">ERP Login</button></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-white text-sm">Campuses & Quick Callback</h4>
            <div className="text-xs text-slate-400 space-y-1.5 tabular-nums">
              <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-blue-400" /> {APP_ENV.campusAddress}</div>
              <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-emerald-400" /> {APP_ENV.supportPhone}</div>
              <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-amber-400" /> {APP_ENV.contactEmail}</div>
            </div>
            <form onSubmit={handleFooterCallback} className="flex gap-2 pt-2">
              <input
                value={callbackPhone}
                onChange={(e) => setCallbackPhone(e.target.value)}
                placeholder="Enter mobile for callback..."
                className="flex-1 min-w-0 px-3 py-2 rounded-xl text-xs bg-slate-900/80 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:border-white/50 tabular-nums"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold text-white shrink-0 shadow-sm hover:opacity-95 transition"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                <Send className="w-3.5 h-3.5" /> Call Me
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 pr-0 sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 text-center sm:text-left">
            <span>© 2026 {APP_ENV.appName}. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span>
              Powered by{' '}
              <a
                href={APP_ENV.poweredByUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-amber-300 hover:text-white underline underline-offset-4 transition"
              >
                {APP_ENV.poweredByName}
              </a>
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4">
            <span>Privacy Policy</span>
            <span>Fee Refund Policy</span>
            <span className="text-slate-300 font-medium">Interactive React ERP Demo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
