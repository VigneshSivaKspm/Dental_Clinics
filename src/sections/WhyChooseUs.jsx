import React from 'react';
import { whyChooseFeatures } from '../data/features';
import FeatureCard from '../components/FeatureCard';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';

export default function WhyChooseUs() {
  return (
    <section className="lumora-section relative overflow-hidden bg-[#23483D] text-white">
      {/* Subtle geometric smile curve background graphic */}
      <svg
        viewBox="0 0 600 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-16 w-[520px] text-[#91AFA0]/15"
      >
        <path
          d="M40 80C150 260 410 270 560 70"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M90 50C190 205 390 212 515 45"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="lumora-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Dental professional photograph */}
          <div data-aos="fade-right" className="lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[20px] border border-[#91AFA0]/35"
              />
              <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-[20px] bg-[#1B382F] shadow-elevated">
                <SmartImage
                  src="/images/why-lumora.jpg"
                  alt="Calm dental professional portrait in a warm, contemporary clinical studio"
                  fallbackLabel="Patient-Centred Care"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right: Heading + 4 vertically arranged features */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="THE LUMORA DIFFERENCE"
              title="A Dental Experience Designed Around You."
              description="Visiting a dentist should feel informed, comfortable and reassuring. Our concept focuses on making every stage of the dental care experience more approachable."
              theme="dark"
              aos="fade-up"
            />

            <div className="mt-8 border-t border-white/15 pt-2">
              {whyChooseFeatures.map((feature, idx) => (
                <FeatureCard
                  key={feature.id}
                  title={feature.title}
                  description={feature.description}
                  iconName={feature.iconName}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
