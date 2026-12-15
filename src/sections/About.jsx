import React from 'react';
import { Check } from 'lucide-react';
import SmartImage from '../components/SmartImage';

const coreValues = [
  'Compassion',
  'Integrity',
  'Precision',
  'Patient Comfort',
  'Continuous Learning',
];

export default function About() {
  return (
    <section id="about" className="lumora-section bg-[#FAF9F5]">
      <div className="lumora-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Composition (~55% -> 6.5 cols => 6/7 split: 7 cols) */}
          <div data-aos="fade-right" className="relative lg:col-span-6">
            <div className="relative pb-12 sm:pb-16">
              {/* Organic sage backdrop */}
              <div
                aria-hidden="true"
                className="absolute -left-4 -top-4 h-[82%] w-[84%] rounded-[24px] bg-[#E4EEE8]"
              />

              {/* Large clinic interior image */}
              <div className="relative z-10 aspect-[4/4.3] w-[90%] overflow-hidden rounded-[20px] border border-[#E8E8E0] bg-white shadow-soft">
                <SmartImage
                  src="/images/about-interior.jpg"
                  alt="Modern, serene dental clinic interior with warm natural surfaces"
                  fallbackLabel="Lumora Clinic Interior"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Overlapping smaller consultation photo */}
              <div className="relative z-20 -mt-20 ml-auto w-[65%] overflow-hidden rounded-[16px] border-4 border-[#FAF9F5] bg-white shadow-elevated sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[54%]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SmartImage
                    src="/images/about-discussion.jpg"
                    alt="Dentist discussing oral health and treatment options with a patient"
                    fallbackLabel="Patient Discussion"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Content (~45% -> 6 cols) */}
          <div data-aos="fade-left" className="relative lg:col-span-6">
            <div className="border-l-2 border-[#23483D] pl-6 md:pl-8">
              <span className="section-eyebrow">ABOUT LUMORA</span>

              <h2 className="mt-3 font-heading font-semibold text-[#29332F]">
                More Than Dentistry. A Better Experience.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#78817B] md:text-[17px]">
                At Lumora Dental Studio, we believe every smile deserves
                thoughtful attention. Our approach combines modern dental
                concepts, personalised care and a welcoming environment to make
                oral healthcare feel more comfortable and approachable.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E8E8E0] pt-7 sm:grid-cols-2">
                <div>
                  <h3 className="font-heading text-base font-semibold text-[#23483D]">
                    Our Mission
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#78817B]">
                    To encourage healthier smiles through preventive dental
                    awareness, personalised treatment planning and compassionate
                    patient experiences.
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-base font-semibold text-[#23483D]">
                    Our Vision
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#78817B]">
                    To create a welcoming dental care experience where
                    confidence, comfort and oral health go hand in hand.
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-[#E8E8E0] pt-6">
                <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-[#29332F]">
                  Our Core Values
                </h3>
                <ul className="mt-3.5 flex flex-wrap gap-2.5">
                  {coreValues.map((value) => (
                    <li
                      key={value}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#29332F]"
                    >
                      <Check
                        className="h-3.5 w-3.5 text-[#23483D]"
                        aria-hidden="true"
                      />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
