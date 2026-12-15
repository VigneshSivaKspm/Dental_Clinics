import React from 'react';
import SectionHeading from '../components/SectionHeading';
import IconResolver from '../components/IconResolver';
import SmartImage from '../components/SmartImage';
import { technologyCategories } from '../data/features';

export default function Technology() {
  return (
    <section className="lumora-section relative overflow-hidden bg-[#23483D] text-white">
      {/* Minimal decorative pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full border border-[#91AFA0]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-12 h-96 w-96 rounded-full bg-[#91AFA0]/10 blur-3xl"
      />

      <div className="lumora-container relative z-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="MODERN DENTAL ENVIRONMENT"
            title="Thoughtful Care, Supported by Modern Dentistry."
            description="Explore the dental technology and equipment categories that can be highlighted on a contemporary dental clinic website."
            theme="dark"
            aos="fade-up"
          />

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="max-w-xs text-xs leading-relaxed text-[#E4EEE8]/75 lg:text-right"
          >
            Illustrative equipment and environment categories only; this
            fictional concept does not claim specific hardware ownership or
            certifications.
          </p>
        </div>

        {/* Asymmetric Grid: Large Featured Photo + Technology Blocks */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Featured Technology Photograph */}
          <div
            data-aos="fade-left"
            className="relative overflow-hidden rounded-[20px] border border-white/15 bg-[#1B382F] lg:col-span-6"
          >
            <div className="aspect-[16/11] h-full min-h-[300px] w-full overflow-hidden">
              <SmartImage
                src="/images/tech-suite.jpg"
                alt="Modern ergonomic dental suite with contemporary digital treatment environment"
                fallbackLabel="Modern Dental Suite"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B382F]/95 via-[#1B382F]/60 to-transparent p-6">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium tracking-wide text-[#E4EEE8] backdrop-blur-sm">
                Illustrative Environment Category
              </span>
              <p className="mt-2 font-heading text-lg font-semibold text-white">
                Calm, Ergonomic Clinical Spaces
              </p>
            </div>
          </div>

          {/* Technology Highlight Blocks */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            {technologyCategories.map((item, idx) => (
              <article
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className="flex flex-col justify-between rounded-[16px] border border-white/15 bg-white/[0.06] p-6 transition-colors duration-300 hover:border-[#91AFA0]/60 hover:bg-white/[0.09]"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#91AFA0]/20 text-[#E4EEE8]">
                    <IconResolver name={item.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#E4EEE8]/80">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] uppercase tracking-[0.14em] text-[#91AFA0]">
                  <span>Concept Category</span>
                  <span>0{idx + 1}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
