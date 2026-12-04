import React, { useState } from 'react';

export default function SmartImage({
  src,
  alt,
  className = '',
  fallbackText = '',
  fallbackSub = '',
  gradient = 'from-slate-900 via-blue-900 to-slate-800',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const initials = (fallbackText || alt || 'SS')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join('');

    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${gradient} flex flex-col items-center justify-center text-white select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px]" />
        <span className="relative z-10 font-extrabold tracking-tight text-2xl sm:text-3xl">
          {initials}
        </span>
        {fallbackSub && (
          <span className="relative z-10 text-[11px] text-blue-100/80 mt-1 px-2 text-center">
            {fallbackSub}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
