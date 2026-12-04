import React from 'react';
import SmartImage from './SmartImage';

export default function PageHeroBanner({
  bgImage,
  bgAlt,
  badgeIcon: BadgeIcon,
  badgeText,
  titleLead,
  titleAccent,
  subtitle,
  actions,
  rightPanel,
  hasOverlapBelow = false,
}) {
  return (
    <section
      className={`relative w-full overflow-hidden bg-[#0B132B] text-white border-b border-slate-800 ${
        hasOverlapBelow ? 'pt-14 pb-20 lg:pt-16 lg:pb-24' : 'py-14 lg:py-20'
      }`}
    >
      {/* Full-Width Background Photography + Executive Gradient Scrim */}
      <div className="absolute inset-0">
        <SmartImage
          src={bgImage}
          alt={bgAlt}
          fallbackText="Aarambh Scholars Academy"
          className="w-full h-full object-cover object-center animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B132B]/95 via-[#0B132B]/85 to-[#0B132B]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/90 via-transparent to-[#0B132B]/35" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-sm animate-fade-up"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              {BadgeIcon && <BadgeIcon className="w-3.5 h-3.5 text-amber-300" />}
              <span>{badgeText}</span>
            </span>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.15] text-white animate-fade-up-delay-1">
              {titleLead}{' '}
              {titleAccent && (
                <span className="font-serif italic font-semibold text-amber-300 tracking-normal">
                  {titleAccent}
                </span>
              )}
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-slate-200/95 leading-relaxed max-w-2xl animate-fade-up-delay-2">
              {subtitle}
            </p>

            {actions && (
              <div className="flex flex-wrap items-center gap-3 pt-2 animate-fade-up-delay-2">
                {actions}
              </div>
            )}
          </div>

          {rightPanel && (
            <div className="lg:col-span-5 flex lg:justify-end animate-fade-up-delay-2">
              {rightPanel}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
