import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export default function ContinuousSlider({
  items,
  renderItem,
  cardClassName = 'w-[300px] sm:w-[320px] lg:w-[310px]',
  speed = 0.75,
  direction = 'ltr', // 'ltr' moves content visually left-to-right; 'rtl' moves right-to-left
  headerLeft,
  headerRightExtra,
}) {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const duplicated = items.length > 0 ? [...items, ...items] : [];

  // Initialize scroll position to midpoint when moving LTR so there is room to scroll left seamlessly
  useEffect(() => {
    const el = trackRef.current;
    if (!el || items.length === 0) return;
    if (direction === 'ltr') {
      const half = el.scrollWidth / 2;
      if (half > 0) el.scrollLeft = half;
    }
  }, [items.length, direction]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || paused || hovered || items.length === 0) return;

    let rafId;
    let carry = 0;

    const step = () => {
      const half = el.scrollWidth / 2;
      if (half > 0) {
        carry += speed;
        if (carry >= 1) {
          const px = Math.floor(carry);
          carry -= px;
          if (direction === 'ltr') {
            el.scrollLeft -= px;
            if (el.scrollLeft <= 1) {
              el.scrollLeft += half;
            }
          } else {
            el.scrollLeft += px;
            if (el.scrollLeft >= half) {
              el.scrollLeft -= half;
            }
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [paused, hovered, speed, direction, items.length]);

  const handleStep = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const delta = dir * 340;
    if (el.scrollLeft + delta <= 0 && half > 0) {
      el.scrollLeft += half;
    } else if (el.scrollLeft + delta >= half && half > 0) {
      el.scrollLeft -= half;
    }
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div
      className="space-y-7"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Controls Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>{headerLeft}</div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 text-[#334155] dark:text-slate-300 hover:bg-slate-100 transition"
          >
            {paused ? (
              <Play className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Pause className="w-3.5 h-3.5 text-blue-600" />
            )}
            <span>{paused ? 'Paused' : 'Continuous'}</span>
          </button>

          <div className="flex items-center gap-1.5 bg-[#F8FAFC] dark:bg-slate-900 p-1 rounded-xl border border-[#E2E8F0] dark:border-slate-700">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Scroll Left"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 text-[#0B132B] dark:text-white shadow-xs hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Scroll Right"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white shadow-xs hover:opacity-95 transition"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {headerRightExtra}
        </div>
      </div>

      {/* Continuous Scroll Viewport with Soft Edge Fade & Pop-Up Clearance */}
      <div className="relative">
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto py-4 px-1 scroll-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {duplicated.map((item, idx) => (
            <div key={`${item.id || idx}-dup-${idx}`} className={`shrink-0 ${cardClassName}`}>
              {renderItem(item, idx)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
