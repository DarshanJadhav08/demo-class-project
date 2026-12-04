import React from 'react';
import {
  Award,
  Target,
  Eye,
  Star,
  CheckCircle2,
  MapPin,
  Clock,
  Phone,
  ExternalLink,
  Building2,
  CalendarCheck,
  ArrowRight,
  BadgeCheck,
} from 'lucide-react';
import SmartImage from '../SmartImage';
import ScrollReveal from '../ScrollReveal';
import PageHeroBanner from '../PageHeroBanner';
import {
  INSTITUTE_STATS,
  FACULTY,
  ACHIEVEMENTS,
  CAMPUS_LOCATIONS,
} from '../../data/mockData';

export default function AboutCentersPage({ onOpenDemo, onExploreErp, onScheduleVisit }) {
  return (
    <div className="animate-fade-up">
      {/* Full-Width Background Hero Banner */}
      <PageHeroBanner
        bgImage="/images/campus-building.jpg"
        bgAlt="Aarambh Scholars Academy Pune Campus"
        badgeIcon={Building2}
        badgeText="About Aarambh & Pune Centers"
        titleLead="14+ Years of Shaping Disciplined Minds &"
        titleAccent="Top Rankers"
        subtitle="Founded in 2012 in Pune by IIT Bombay alumnus Prof. Rajesh Sharma, Aarambh Scholars Academy unites small-batch conceptual mastery, weekly NTA CBT testing, and complete parent transparency."
        hasOverlapBelow
        actions={
          <>
            <button
              onClick={() => onOpenDemo()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white shadow-lg hover:-translate-y-0.5 transition"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              <CalendarCheck className="w-4 h-4" /> Book Free Demo Class
            </button>
            <button
              onClick={onExploreErp}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-md text-white transition"
            >
              Explore ERP Portal <ArrowRight className="w-4 h-4" />
            </button>
          </>
        }
        rightPanel={
          <div className="w-full lg:w-80 p-5 rounded-2xl bg-slate-950/60 border border-white/15 backdrop-blur-xl shadow-2xl space-y-3.5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-300 border-b border-white/10 pb-2.5">
              Pune Academic Network
            </div>
            <div className="space-y-2 text-xs text-slate-200">
              <div className="flex items-center gap-2"><BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" /> FC Road Flagship Headquarters</div>
              <div className="flex items-center gap-2"><BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" /> Kothrud Foundation & NEET Hub</div>
              <div className="flex items-center gap-2"><BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" /> Viman Nagar Study Center</div>
            </div>
            <div className="pt-2 border-t border-white/10 text-[11px] font-mono text-amber-300">
              ISO 9001:2015 • Est. 2012
            </div>
          </div>
        }
      />

      {/* Floating Stats Strip */}
      <section className="relative z-20 -mt-6 sm:-mt-9 px-4 sm:px-6 lg:px-8 pb-6">
        <div className="max-w-7xl mx-auto rounded-3xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 shadow-2xl overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0] dark:divide-slate-800">
          {INSTITUTE_STATS.map((st, idx) => {
            const colors = ['#059669', '#1D4ED8', '#D97706', '#0B132B'];
            const accentColor = colors[idx % colors.length];
            return (
              <div key={st.label} className="relative p-5 sm:p-6 hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition">
                <div className="absolute top-0 inset-x-0 h-1" style={{ backgroundColor: accentColor }} />
                <div className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums" style={{ color: accentColor }}>
                  {st.value}
                </div>
                <div className="text-sm font-bold text-[#0B132B] dark:text-white mt-1.5">{st.label}</div>
                <div className="text-xs font-medium text-[#64748B] dark:text-slate-400">{st.sub}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vision, Mission & Achievements */}
      <section className="bg-[#F8FAFC] dark:bg-[#090D16] py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 p-7 shadow-sm space-y-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                <Target className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0B132B] dark:text-white">Our Mission</h2>
              <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                To replace overcrowded rote coaching with focused 36-scholar mentorship where every student builds rock-solid NCERT fundamentals, problem-solving stamina, and weekly measurable progress.
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 p-7 shadow-sm space-y-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                <Eye className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0B132B] dark:text-white">Our Vision</h2>
              <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                To set Maharashtra’s gold standard for transparent, data-backed coaching—uniting IIT/Ph.D. faculty mentorship with live parent visibility into attendance, test analytics, and holistic growth.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] dark:text-white mb-6 flex items-center gap-2">
              <Award className="w-6 h-6" style={{ color: 'var(--color-accent)' }} />
              Major Institute Achievements
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.title}
                  className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display text-xl font-bold tabular-nums" style={{ color: 'var(--color-accent)' }}>
                      {ach.metric}
                    </span>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0B132B] dark:text-white">{ach.title}</h3>
                  <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 mt-1.5 leading-relaxed">
                    {ach.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Faculty Profiles */}
      <section className="bg-white dark:bg-[#0D1322] py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] dark:text-white mb-8">
            Senior Academic Faculty & Subject Heads
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACULTY.map((f) => (
              <div
                key={f.id}
                className="rounded-2xl bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 p-6 shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <SmartImage
                      src={f.photo}
                      alt={f.name}
                      fallbackText={f.name}
                      fallbackSub={f.subject}
                      gradient="from-[#0B132B] via-[#1E293B] to-[#1D4ED8]"
                      className="w-16 h-16 rounded-2xl object-cover object-top shrink-0 border border-[#E2E8F0] dark:border-slate-700"
                    />
                    <div className="min-w-0">
                      <span
                        className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider mb-1"
                        style={{ backgroundColor: 'var(--color-accent-soft)', color: 'var(--color-accent)' }}
                      >
                        {f.subject}
                      </span>
                      <h3 className="font-display font-bold text-base text-[#0B132B] dark:text-white truncate">{f.name}</h3>
                      <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400 truncate">{f.role}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-400 text-xs font-bold tabular-nums shrink-0">
                    <Star className="w-3 h-3 fill-current" /> {f.rating}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-800/70 border border-[#E2E8F0] dark:border-slate-700/60 text-xs space-y-1">
                  <div className="font-bold text-[#0B132B] dark:text-white">{f.qualification}</div>
                  <div className="text-[#64748B] dark:text-slate-400 flex justify-between tabular-nums">
                    <span>{f.experience}</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">{f.mentoredCount}</span>
                  </div>
                </div>
                <p className="text-xs text-[#334155] dark:text-slate-300">
                  <strong>Focus:</strong> {f.specialty}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Campus Centers */}
      <section className="bg-[#EFF6FF] dark:bg-[#090D16] py-14">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B] dark:text-white mb-8 flex items-center gap-2">
            <Building2 className="w-6 h-6" style={{ color: 'var(--color-accent)' }} />
            Pune Study Centers & Campuses
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CAMPUS_LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                className="rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-slate-800 overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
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
                    <div className="absolute bottom-3 left-4 right-4 text-white font-display font-bold text-lg">
                      {loc.name}
                    </div>
                  </div>

                  <div className="p-5 space-y-3 text-xs sm:text-sm">
                    <div className="flex items-start gap-2 text-[#334155] dark:text-slate-300">
                      <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                      <div>
                        <div className="font-semibold text-[#0B132B] dark:text-white">{loc.address}</div>
                        <div className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                          Landmark: {loc.landmark}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                      <Clock className="w-4 h-4 shrink-0" style={{ color: 'var(--color-accent)' }} />
                      <span>{loc.timing}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
                      <Phone className="w-4 h-4 shrink-0 text-emerald-600" />
                      <span className="font-bold text-[#0B132B] dark:text-slate-200">{loc.phone}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/70 text-[11px] font-semibold text-[#334155] dark:text-slate-300">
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
                    Schedule Visit
                  </button>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl text-xs font-bold border border-[#E2E8F0] dark:border-slate-700 text-[#334155] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Map <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
