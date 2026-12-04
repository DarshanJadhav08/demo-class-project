import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck,
  IndianRupee,
  CalendarDays,
  ClipboardCheck,
  BookOpen,
  MessageCircleQuestion,
  IdCard,
  UserPlus,
  Globe,
  Users,
  Award,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import { getFeeStatus } from '../utils/format';
import SmartImage from './SmartImage';
import BrandLogo from './BrandLogo';

const PERSONA_BY_ROLE = {
  admin: {
    name: 'Prof. Rajesh Sharma',
    subtitle: 'Director & HOD Physics',
    badge: 'FC Road HQ',
    color: '#1D4ED8',
    icon: ShieldCheck,
    photo: '/images/director-sharma.jpg',
  },
  teacher: {
    name: 'Mrs. Priya Patil',
    subtitle: 'Senior Chemistry Faculty',
    badge: '3 Active Batches',
    color: '#059669',
    icon: UserCheck,
    photo: '/images/faculty-priya.jpg',
  },
  student: {
    name: 'Aarav Kulkarni',
    subtitle: 'EVE-12-JEE • ASA-12J-01',
    badge: 'Rank #1 Scholar',
    color: '#D97706',
    icon: BookOpen,
    photo: '/images/student-aarav.jpg',
  },
  parent: {
    name: 'Mr. Milind Kulkarni',
    subtitle: 'Guardian of Aarav K.',
    badge: 'Parent Access',
    color: '#0F766E',
    icon: Users,
    photo: null,
  },
};

export default function ErpLayout({
  t,
  role,
  onSwitchRole,
  activeTab,
  students = [],
  doubts = [],
  leads = [],
  mobileNavOpen,
  setMobileNavOpen,
  children,
}) {
  const navigate = useNavigate();
  const persona = PERSONA_BY_ROLE[role] || PERSONA_BY_ROLE.admin;
  const PersonaIcon = persona.icon;

  const openDoubtsCount = doubts.filter((d) => d.status === 'Open').length;
  const overdueFeesCount = students.filter(
    (s) => getFeeStatus(s.totalFee, s.paidFee, s.nextDueDate) === 'Overdue'
  ).length;
  const activeLeadsCount = leads.filter((l) => l.stage !== 'Admitted').length;

  const sections = [
    {
      heading: 'Command & Overview',
      items: [
        { id: 'overview', label: t.nav.overview, icon: LayoutDashboard, roles: ['admin', 'teacher', 'student', 'parent'] },
        { id: 'students', label: t.nav.students, icon: Users, badge: students.length, roles: ['admin', 'teacher'] },
        { id: 'crm', label: t.nav.crm, icon: UserPlus, badge: activeLeadsCount || null, roles: ['admin'] },
        { id: 'operations', label: t.nav.operations || 'Faculty & Admin Ops', icon: Briefcase, badge: 'New', roles: ['admin'] },
      ],
    },
    {
      heading: 'Academics & Exams',
      items: [
        { id: 'attendance', label: t.nav.attendance, icon: CalendarCheck, roles: ['admin', 'teacher', 'student', 'parent'] },
        { id: 'exams', label: t.nav.exams, icon: Award, roles: ['admin', 'teacher', 'student', 'parent'] },
        { id: 'timetable', label: t.nav.timetable, icon: CalendarDays, roles: ['admin', 'teacher', 'student', 'parent'] },
        { id: 'homework', label: t.nav.homework, icon: ClipboardCheck, roles: ['admin', 'teacher', 'student', 'parent'] },
        { id: 'vault', label: t.nav.vault, icon: BookOpen, roles: ['admin', 'teacher', 'student', 'parent'] },
      ],
    },
    {
      heading: 'Finance & Campus Support',
      items: [
        {
          id: 'fees',
          label: t.nav.fees,
          icon: IndianRupee,
          badge: role === 'admin' && overdueFeesCount > 0 ? overdueFeesCount : null,
          badgeTone: 'amber',
          roles: ['admin', 'teacher', 'student', 'parent'],
        },
        {
          id: 'doubts',
          label: t.nav.doubts,
          icon: MessageCircleQuestion,
          badge: openDoubtsCount > 0 ? openDoubtsCount : null,
          badgeTone: 'blue',
          roles: ['admin', 'teacher', 'student', 'parent'],
        },
        { id: 'tools', label: t.nav.tools, icon: IdCard, roles: ['admin', 'teacher', 'student', 'parent'] },
      ],
    },
  ];

  const SidebarContent = (
    <div className="flex flex-col h-full justify-between p-4 gap-4">
      <div className="space-y-4">
        {/* ERP Sidebar Brand Crest Logo */}
        <div className="px-0.5 pb-3 border-b border-slate-200 dark:border-slate-800">
          <BrandLogo
            subtitle="ERP Management v2.6"
            badgeText={null}
            compact
          />
        </div>

        {/* Logged-In Persona Profile Card */}
        <div
          className="rounded-2xl p-3.5 text-white shadow-lg relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, #0B132B 0%, ${persona.color} 150%)`,
          }}
        >
          <div className="absolute -right-6 -top-6 w-20 h-20 rounded-full bg-white/10 pointer-events-none" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-11 h-11 rounded-full bg-white/15 border-2 border-amber-300/70 overflow-hidden flex items-center justify-center shrink-0">
              {persona.photo ? (
                <SmartImage
                  src={persona.photo}
                  alt={persona.name}
                  fallbackText={persona.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <PersonaIcon className="w-5 h-5 text-amber-300" />
              )}
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-sm truncate">{persona.name}</div>
              <div className="text-[11px] text-slate-200/90 truncate">{persona.subtitle}</div>
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-white/15 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider relative z-10">
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {t.roles[role]}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white/15 text-white">{persona.badge}</span>
          </div>
        </div>

        {/* Compact 4-Role Switcher */}
        {onSwitchRole && (
          <div className="p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 grid grid-cols-4 gap-1">
            {['admin', 'teacher', 'student', 'parent'].map((rKey) => {
              const active = role === rKey;
              return (
                <button
                  key={rKey}
                  type="button"
                  onClick={() => {
                    onSwitchRole(rKey);
                    setMobileNavOpen(false);
                  }}
                  className={`py-1.5 rounded-lg text-[10px] font-bold capitalize transition ${
                    active
                      ? 'text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'
                  }`}
                  style={active ? { backgroundColor: PERSONA_BY_ROLE[rKey].color } : undefined}
                >
                  {rKey}
                </button>
              );
            })}
          </div>
        )}

        {/* Categorized Module Navigation */}
        <div className="space-y-4">
          {sections.map((section) => {
            const visibleItems = section.items.filter((it) => it.roles.includes(role));
            if (visibleItems.length === 0) return null;
            return (
              <div key={section.heading} className="space-y-1">
                <div className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {section.heading}
                </div>
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        navigate(`/erp/${item.id}`);
                        setMobileNavOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-all text-left ${
                        active
                          ? 'text-white shadow-md'
                          : 'text-[#334155] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                      }`}
                      style={
                        active
                          ? { background: `linear-gradient(90deg, var(--color-primary) 0%, ${persona.color} 135%)` }
                          : undefined
                      }
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className="w-4 h-4 shrink-0"
                          style={!active ? { color: persona.color } : undefined}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge !== undefined && item.badge !== null && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums shrink-0 ${
                            active
                              ? 'bg-white/20 text-white'
                              : item.badgeTone === 'amber'
                              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                              : item.badge === 'New'
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-[#0B132B] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <Globe className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />
          View Public Website
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-6.25rem)] bg-[#F1F5F9] dark:bg-[#080C15]">
      <div className="max-w-[1440px] mx-auto flex min-h-[calc(100vh-6.25rem)]">
        <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0D1322] no-print">
          <div className="sticky top-[6.25rem] h-[calc(100vh-6.25rem)] overflow-y-auto">
            {SidebarContent}
          </div>
        </aside>

        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex no-print">
            <div
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
              onClick={() => setMobileNavOpen(false)}
            />
            <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-[#0D1322] border-r border-slate-200 dark:border-slate-800 h-full overflow-y-auto z-10">
              {SidebarContent}
            </aside>
          </div>
        )}

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
