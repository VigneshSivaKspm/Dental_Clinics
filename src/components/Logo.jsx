import React from 'react';

export default function Logo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light';
  const markPrimary = isLight ? '#FAF9F5' : '#23483D';
  const markAccent = isLight ? '#91AFA0' : '#91AFA0';
  const markDot = isLight ? '#E9DFCE' : '#23483D';
  const titleColor = isLight ? 'text-[#FAF9F5]' : 'text-[#23483D]';
  const subtitleColor = isLight ? 'text-[#91AFA0]' : 'text-[#78817B]';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="42"
        height="42"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="45"
          height="45"
          rx="13"
          stroke={isLight ? 'rgba(250,249,245,0.22)' : '#E8E8E0'}
          strokeWidth="1.5"
          fill={isLight ? 'rgba(255,255,255,0.06)' : '#FFFFFF'}
        />
        {/* Subtle geometric dental crown arc */}
        <path
          d="M15.5 19.5C17.8 15.8 21.1 14.8 24 16.7C26.9 14.8 30.2 15.8 32.5 19.5"
          stroke={markAccent}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Abstract calm smile curve */}
        <path
          d="M12.5 25.5C16.2 32.2 20.4 35 24 35C27.6 35 31.8 32.2 35.5 25.5"
          stroke={markPrimary}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="24" cy="12.5" r="1.8" fill={markDot} />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-bold tracking-[0.14em] ${titleColor}`}
        >
          LUMORA
        </span>
        <span
          className={`mt-1 font-body text-[10px] font-medium tracking-[0.24em] ${subtitleColor}`}
        >
          DENTAL STUDIO
        </span>
      </div>
    </div>
  );
}
