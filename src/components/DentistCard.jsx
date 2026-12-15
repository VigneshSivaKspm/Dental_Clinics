import React from 'react';
import SmartImage from './SmartImage';

export default function DentistCard({ dentist, index }) {
  const delay = index * 100;

  return (
    <article
      data-aos="zoom-in"
      data-aos-delay={delay}
      className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-[#E8E8E0] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#E4EEE8]">
        <SmartImage
          src={dentist.image}
          alt={dentist.alt}
          fallbackLabel={dentist.name}
          className="image-zoom-target h-full w-full object-cover object-top"
        />
        <div className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF9F5]/92 px-3 py-1 text-[10.5px] font-medium tracking-wide text-[#23483D] backdrop-blur-sm">
          Fictional Demonstration Profile
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="font-body text-xs font-semibold uppercase tracking-[0.12em] text-[#23483D]/80">
          {dentist.speciality}
        </span>
        <h3 className="mt-1.5 font-heading text-xl font-semibold text-[#29332F]">
          {dentist.name}
        </h3>
        <p className="mt-0.5 font-body text-sm font-medium text-[#78817B]">
          {dentist.designation}
        </p>
        <p className="mt-3.5 border-t border-[#E8E8E0] pt-3.5 text-sm leading-relaxed text-[#78817B]">
          {dentist.description}
        </p>
      </div>
    </article>
  );
}
