import React from 'react';

export default function BrandLogo({
  subtitle = 'JEE • NEET • MHT-CET • Std 8–12',
  badgeText = 'Interactive Demo',
  inverted = false,
  compact = false,
}) {
  return (
    <div className="flex items-center gap-3 min-w-0 group select-none">
      {/* Dynamic Custom Vector Crest Emblem */}
      <div className="relative shrink-0">
        <div
          className="w-11 h-11 rounded-2xl p-[1.5px] shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg"
          style={{
            background:
              'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 65%, #F59E0B 100%)',
          }}
        >
          <div
            className="w-full h-full rounded-[14px] flex items-center justify-center relative overflow-hidden"
            style={{
              background:
                'linear-gradient(145deg, var(--color-primary) 15%, var(--color-primary-light) 100%)',
            }}
          >
            {/* Subtle sheen */}
            <div className="absolute -top-4 -left-4 w-9 h-9 rounded-full bg-white/15 blur-xs pointer-events-none" />
            <svg viewBox="0 0 40 40" className="w-7 h-7 relative z-10" fill="none">
              {/* Academic Laurel / Orbit Arc */}
              <path
                d="M8 27.5C11 31.5 15.2 33.5 20 33.5C24.8 33.5 29 31.5 32 27.5"
                stroke="#FBBF24"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Rising Apex "A" Crest */}
              <path
                d="M12.5 26.5L20 9.5L27.5 26.5"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15.4 21.2H24.6"
                stroke="#FBBF24"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* North Star Spark at Peak */}
              <circle cx="20" cy="6.2" r="2.1" fill="#FBBF24" className="animate-pulse" />
            </svg>
          </div>
        </div>
      </div>

      {/* Wordmark Lockup */}
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={`font-display font-extrabold tracking-tight leading-none truncate ${
              compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
            } ${inverted ? 'text-white' : 'text-[#0B132B] dark:text-white'}`}
          >
            Aarambh{' '}
            <span
              className="font-serif italic font-bold"
              style={{ color: inverted ? '#FBBF24' : 'var(--color-accent)' }}
            >
              Scholars
            </span>
            {!compact && (
              <span className={inverted ? ' text-slate-200 font-bold' : ' text-[#0B132B] dark:text-slate-100 font-bold'}>
                {' '}Academy
              </span>
            )}
          </span>

          {badgeText && (
            <span
              className="hidden 2xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider shrink-0"
              style={{
                backgroundColor: inverted ? 'rgba(255,255,255,0.14)' : 'var(--color-accent-soft)',
                color: inverted ? '#FBBF24' : 'var(--color-accent)',
              }}
            >
              {badgeText}
            </span>
          )}
        </div>

        {subtitle && (
          <p
            className={`text-[10px] sm:text-[11px] font-semibold tracking-wide mt-0.5 truncate hidden sm:block ${
              inverted ? 'text-slate-300' : 'text-[#64748B] dark:text-slate-400'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
