import React from 'react';
import SectionHeading from '../components/SectionHeading';
import IconResolver from '../components/IconResolver';
import SmartImage from '../components/SmartImage';
import Button from '../components/Button';
import { smileCareHighlights } from '../data/features';

export default function SmileAesthetics() {
  return (
    <section
      id="smile-care"
      className="lumora-section relative overflow-hidden bg-[#E9DFCE]/55"
    >
      {/* Subtle decorative smile line */}
      <svg
        viewBox="0 0 360 120"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-6 w-72 text-[#23483D]/10"
      >
        <path
          d="M15 35C95 105 250 108 345 30"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="lumora-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Large smiling portrait */}
          <div data-aos="fade-right" className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -right-5 h-[90%] w-[90%] rounded-[24px] bg-[#E9DFCE]"
              />
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[22px] border border-[#E8E8E0] bg-white shadow-elevated">
                <SmartImage
                  src="/images/smile-aesthetics.jpg"
                  alt="Natural, confident adult smile photographed in warm natural daylight"
                  fallbackLabel="Natural Smile Aesthetics"
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial heading + 3 highlights */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="YOUR SMILE, YOUR CHOICE"
              title="Explore the Possibilities of Smile Aesthetics."
              description="Discover illustrative cosmetic dentistry concepts designed to demonstrate how a dental practice can communicate smile-enhancing services in a clear and welcoming way."
              aos="fade-up"
            />

            <div className="mt-8 space-y-4">
              {smileCareHighlights.map((item, idx) => (
                <article
                  key={item.id}
                  data-aos="fade-up"
                  data-aos-delay={idx * 100}
                  className="flex items-start gap-4 rounded-[14px] border border-[#E8E8E0] bg-white p-5 transition-shadow duration-300 hover:shadow-card"
                >
                  <div className="icon-badge rounded-[10px] bg-[#E4EEE8] text-[#23483D]">
                    <IconResolver name={item.iconName} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-[#29332F]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#78817B]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div data-aos="fade-up" data-aos-delay="300" className="mt-8">
              <Button href="#contact" variant="primary">
                Explore Consultation Info
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
