import React from 'react';

const LOGO_URL = 'https://www.legendaryone.in/logo.png';

export default function Logo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light';
  const titleColor = isLight ? 'text-[#FAF9F5]' : 'text-[#23483D]';
  const subtitleColor = isLight ? 'text-[#91AFA0]' : 'text-[#78817B]';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={LOGO_URL}
        alt="LEO Dental logo"
        width="48"
        height="48"
        className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-bold tracking-[0.14em] ${titleColor}`}
        >
          LEO
        </span>
        <span
          className={`mt-1 font-body text-[10px] font-medium tracking-[0.24em] ${subtitleColor}`}
        >
          DENTAL
        </span>
      </div>
    </div>
  );
}
