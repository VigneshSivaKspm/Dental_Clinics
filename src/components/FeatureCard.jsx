import React from 'react';
import IconResolver from './IconResolver';

export default function FeatureCard({
  title,
  description,
  iconName,
  index = 0,
  variant = 'horizontal',
}) {
  if (variant === 'trust') {
    return (
      <div
        data-aos="fade-up"
        data-aos-delay={index * 100}
        className="flex items-start gap-4 px-2 py-3 md:px-4"
      >
        <div className="icon-badge rounded-[10px] bg-[#E4EEE8] text-[#23483D]">
          <IconResolver name={iconName} className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-heading text-base font-semibold text-[#29332F]">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-snug text-[#78817B]">{description}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 100}
      className="flex items-start gap-4 border-b border-white/15 py-5 last:border-b-0"
    >
      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#E4EEE8]">
        <IconResolver name={iconName} className="h-5 w-5" />
      </div>
      <div>
        <h3 className="font-heading text-lg font-semibold text-white">{title}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[#E4EEE8]/85">
          {description}
        </p>
      </div>
    </div>
  );
}
