import React from 'react';
import Button from '../components/Button';
import SmartImage from '../components/SmartImage';

export default function CTA() {
  return (
    <section className="bg-[#FAF9F5] py-12 md:py-16">
      <div className="lumora-container">
        <div
          data-aos="zoom-in"
          className="relative overflow-hidden rounded-[24px] bg-[#23483D] p-8 text-white shadow-elevated md:p-12 lg:p-16"
        >
          {/* Muted sage organic shapes & smile-line graphic */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#91AFA0]/20"
          />
          <svg
            viewBox="0 0 400 140"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-8 w-80 text-[#91AFA0]/20"
          >
            <path
              d="M10 35C110 120 275 122 385 30"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="section-eyebrow text-[#91AFA0]">
                LUMORA DENTAL STUDIO
              </span>
              <h2 className="mt-3 font-heading font-semibold text-white">
                Your Best Smile Begins with Thoughtful Care.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E4EEE8]/85 md:text-[17px]">
                Take the first step towards understanding your dental health and
                exploring personalised smile care options.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
                <Button href="#treatments" variant="light" className="w-full sm:w-auto">
                  Explore Dental Treatments
                </Button>
                <Button
                  href="#contact"
                  variant="outline-light"
                  className="w-full sm:w-auto"
                >
                  Contact Lumora
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto aspect-[4/3.6] max-w-[380px] overflow-hidden rounded-[18px] border border-white/15 bg-[#1B382F] shadow-lg">
                <SmartImage
                  src="/images/cta-smile.jpg"
                  alt="Warm, natural smiling portrait reflecting calm confidence"
                  fallbackLabel="Confident Smiles"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
