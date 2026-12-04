import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Sun,
  Moon,
  Languages,
  Globe,
  LayoutDashboard,
  ShieldCheck,
  UserCheck,
  BookOpen,
  Users,
  Menu,
  X,
  LogIn,
  Phone,
  RotateCcw,
  CalendarCheck,
} from 'lucide-react';
import { THEME_PRESETS } from '../data/mockData';
import BrandLogo from './BrandLogo';
import { APP_ENV } from '../config/env';

const ROLE_META = {
  admin: { icon: ShieldCheck },
  teacher: { icon: UserCheck },
  student: { icon: BookOpen },
  parent: { icon: Users },
};

export default function TopBar({
  t,
  role,
  setRole,
  darkMode,
  setDarkMode,
  accent,
  setAccent,
  lang,
  setLang,
  onOpenDemo,
  onOpenLogin,
  onResetDemo,
  mobileNavOpen,
  setMobileNavOpen,
}) {
  const [publicMenuOpen, setPublicMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isErp = location.pathname.startsWith('/erp');
  const RoleIcon = ROLE_META[role]?.icon || ShieldCheck;

  const pageLinks = [
    { to: '/', label: t.pages.home },
    { to: '/courses', label: t.pages.courses },
    { to: '/results', label: t.pages.results },
    { to: '/about', label: t.pages.about },
  ];

  const handleNavigate = (to) => {
    navigate(to);
    setPublicMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 no-print">
      {/* Slim Utility Bar */}
      <div
        className="text-slate-200 border-b border-white/10"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-7 h-9 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4 min-w-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300 tabular-nums">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              {APP_ENV.supportPhone}
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="truncate">Admissions Open 2026–27 • ASAT Scholarship Up to 40%</span>
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-800/90 border border-slate-700">
              <RoleIcon className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <select
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  navigate('/erp/overview');
                }}
                aria-label={t.switchRole}
                className="bg-transparent text-[11px] font-semibold text-white focus:outline-none cursor-pointer"
              >
                <option value="admin" className="bg-slate-900">{t.roles.admin}</option>
                <option value="teacher" className="bg-slate-900">{t.roles.teacher}</option>
                <option value="student" className="bg-slate-900">{t.roles.student}</option>
                <option value="parent" className="bg-slate-900">{t.roles.parent}</option>
              </select>
            </div>

            <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-900/60 border border-white/15">
              {THEME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setAccent(preset.id)}
                  title={preset.name}
                  className={`w-3.5 h-3.5 rounded-full transition-transform ${
                    accent === preset.id ? 'ring-2 ring-white scale-110' : 'opacity-70 hover:opacity-100'
                  }`}
                  style={{ background: `linear-gradient(135deg, ${preset.primary} 45%, ${preset.accent} 55%)` }}
                />
              ))}
            </div>

            <button
              onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800/90 border border-slate-700 text-[11px] font-semibold hover:bg-slate-700"
              title="Switch English / Marathi"
            >
              <Languages className="w-3 h-3 text-blue-400" />
              <span>{lang === 'en' ? 'EN' : 'मराठी'}</span>
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1 rounded-md bg-slate-800/90 border border-slate-700 text-amber-300 hover:bg-slate-700"
              title={darkMode ? t.lightMode : t.darkMode}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={onResetDemo}
              className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800/90 border border-slate-700 text-[11px] text-slate-300 hover:text-white hover:bg-slate-700"
              title="Reset Demo Data to Default"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar — Logo Anchored Left */}
      <div className="bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-slate-800 shadow-xs">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-7 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 mr-auto">
            {isErp && (
              <button
                onClick={() => setMobileNavOpen(!mobileNavOpen)}
                className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Toggle ERP Sidebar"
              >
                {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            )}
            <button
              onClick={() => handleNavigate('/')}
              className="text-left min-w-0"
              aria-label="Aarambh Scholars Academy Home"
            >
              <BrandLogo badgeText={t.demoBadge} />
            </button>
          </div>

          {/* Center Routed Page Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {pageLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'text-[#334155] dark:text-slate-300 hover:text-[#0B132B] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`
                }
                style={({ isActive }) => (isActive ? { backgroundColor: 'var(--color-primary)' } : undefined)}
              >
                {link.label}
              </NavLink>
            ))}
            <button
              onClick={() => handleNavigate(isErp ? '/' : '/erp/overview')}
              className={`ml-1 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                isErp
                  ? 'text-white shadow-sm'
                  : 'text-[#334155] dark:text-slate-300 hover:text-[#0B132B] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
              style={isErp ? { backgroundColor: 'var(--color-primary)' } : undefined}
            >
              {isErp ? <Globe className="w-4 h-4" /> : <LayoutDashboard className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />}
              <span>{t.erpDashboard}</span>
            </button>
          </nav>

          {/* Right CTAs */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenDemo}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border border-[#E2E8F0] dark:border-slate-700 text-[#0B132B] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <CalendarCheck className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />
              <span>{t.hero.bookDemo}</span>
            </button>

            <button
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95 active:scale-[0.98] transition"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              <LogIn className="w-4 h-4" />
              <span>{t.loginPortal}</span>
            </button>

            {!isErp && (
              <button
                onClick={() => setPublicMenuOpen(!publicMenuOpen)}
                className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Toggle Page Navigation"
              >
                {publicMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Public Menu */}
        {!isErp && publicMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-4 py-3 space-y-1.5">
            {pageLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => {
                  setPublicMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={({ isActive }) =>
                  `block w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`
                }
                style={({ isActive }) => (isActive ? { backgroundColor: 'var(--color-primary)' } : undefined)}
              >
                {link.label}
              </NavLink>
            ))}
            <button
              onClick={() => handleNavigate('/erp/overview')}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white flex items-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />
              Open {t.erpDashboard}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
