import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
  aos,
}) {
  const isDark = theme === 'dark';
  const alignClass =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div
      className={`flex flex-col ${alignClass} ${className}`}
      {...(aos ? { 'data-aos': aos } : {})}
    >
      {eyebrow && (
        <span
          className={`section-eyebrow mb-3 inline-flex items-center gap-2 ${
            isDark ? 'text-[#91AFA0]' : 'text-[#23483D]'
          }`}
        >
          <span
            className={`inline-block h-[1.5px] w-5 ${
              isDark ? 'bg-[#91AFA0]' : 'bg-[#23483D]'
            }`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`max-w-2xl font-heading font-semibold ${
          isDark ? 'text-white' : 'text-[#29332F]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-xl text-base leading-relaxed md:text-[17px] ${
            isDark ? 'text-[#E4EEE8]/85' : 'text-[#78817B]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
