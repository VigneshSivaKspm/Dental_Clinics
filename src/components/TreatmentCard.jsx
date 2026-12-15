import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import IconResolver from './IconResolver';

const variantStyles = {
  sage: {
    card: 'bg-[#91AFA0]/25 border-[#91AFA0]/40 hover:border-[#23483D]/40',
    iconBox: 'bg-[#23483D] text-white',
    tag: 'bg-white/80 text-[#23483D]',
  },
  mint: {
    card: 'bg-[#E4EEE8] border-[#91AFA0]/35 hover:border-[#23483D]/40',
    iconBox: 'bg-white text-[#23483D]',
    tag: 'bg-white/85 text-[#23483D]',
  },
  beige: {
    card: 'bg-[#E9DFCE]/55 border-[#E9DFCE] hover:border-[#23483D]/30',
    iconBox: 'bg-white text-[#23483D]',
    tag: 'bg-white/80 text-[#29332F]',
  },
  ivory: {
    card: 'bg-[#FAF9F5] border-[#E8E8E0] hover:border-[#91AFA0]',
    iconBox: 'bg-[#E4EEE8] text-[#23483D]',
    tag: 'bg-[#E4EEE8]/70 text-[#23483D]',
  },
  white: {
    card: 'bg-white border-[#E8E8E0] hover:border-[#91AFA0]',
    iconBox: 'bg-[#E4EEE8] text-[#23483D]',
    tag: 'bg-[#FAF9F5] text-[#78817B]',
  },
};

export default function TreatmentCard({ treatment, index }) {
  const styles = variantStyles[treatment.variant] || variantStyles.white;
  const delay = (index % 3) * 100;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={delay}
      className={`treatment-card group flex h-full flex-col justify-between rounded-[16px] border p-6 md:p-7 ${
        styles.card
      } ${treatment.wide ? 'md:col-span-2 lg:col-span-2' : ''}`}
    >
      <div>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div
            className={`inline-flex h-12 w-12 items-center justify-center rounded-[12px] transition-transform duration-300 group-hover:scale-105 ${styles.iconBox}`}
          >
            <IconResolver name={treatment.iconName} className="h-5 w-5" />
          </div>
          <span
            className={`rounded-full px-3 py-1 font-body text-[11px] font-medium tracking-wide ${styles.tag}`}
          >
            {treatment.tag}
          </span>
        </div>

        <h3 className="font-heading text-xl font-semibold text-[#29332F]">
          {treatment.title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#78817B]">
          {treatment.description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#23483D]/10 pt-4">
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#23483D] transition-colors hover:text-[#1B382F]"
        >
          <span>Learn about this concept</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
        <span className="font-body text-xs text-[#78817B]/80">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </article>
  );
}
