import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import SmartImage from '../components/SmartImage';

const trustBadges = [
  'Patient-Focused Approach',
  'Modern Dental Environment',
  'Personalised Care',
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF9F5] pb-16 pt-10 md:pb-24 md:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Subtle organic sage backdrop accents */}
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-[#E4EEE8]/75 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-8 h-[280px] w-[280px] rounded-full bg-[#E9DFCE]/45 blur-3xl"
        aria-hidden="true"
      />

      <div className="lumora-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content (~52% -> 6.2 cols => 6 cols with subtle extra measure) */}
          <div className="lg:col-span-6 lg:pr-4">
            <div data-aos="fade-right">
              <span className="section-eyebrow inline-flex items-center gap-2.5 rounded-full border border-[#E8E8E0] bg-white px-4 py-1.5 text-[11px] shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#91AFA0]" aria-hidden="true" />
                YOUR SMILE, OUR PASSION
              </span>

              <h1 className="mt-6 font-heading font-bold text-[#29332F]">
                Where Healthy Smiles Meet{' '}
                <span className="relative inline-block text-[#23483D]">
                  Exceptional Care.
                  <svg
                    viewBox="0 0 260 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 w-full"
                  >
                    <path
                      d="M4 11C64 3 180 2 256 12"
                      stroke="#91AFA0"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      className="smile-line-animate"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#78817B] md:text-[17.5px]">
                Discover a more thoughtful dental experience at Lumora Dental
                Studio. From preventive check-ups to advanced smile-enhancing
                treatments, we combine modern dentistry with personalised care
                to help you feel confident about every smile.
              </p>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button href="#treatments" variant="primary" className="w-full sm:w-auto">
                Explore Our Treatments
              </Button>
              <Button href="#dentists" variant="secondary" className="w-full sm:w-auto">
                Meet Our Dental Team
              </Button>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E8E8E0] pt-6"
            >
              {trustBadges.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#29332F]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#23483D]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Composition (~48% -> 6 cols) */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[540px] pb-10 sm:pb-12 lg:ml-auto lg:mr-0">
              {/* Large soft sage organic shape behind main photograph */}
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-[88%] w-[88%] rounded-[44%_56%_48%_52%/42%_46%_54%_58%] bg-[#E4EEE8] md:-right-6 md:-top-6"
              />

              {/* Minimal smile-inspired line illustration */}
              <svg
                viewBox="0 0 140 80"
                fill="none"
                aria-hidden="true"
                className="absolute -left-5 top-10 z-20 hidden w-28 text-[#91AFA0] sm:block"
              >
                <path
                  d="M12 28C38 62 96 64 128 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M28 18C48 40 86 42 110 16"
                  stroke="#E9DFCE"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              {/* Main editorial portrait */}
              <div
                data-aos="fade-left"
                className="relative z-10 aspect-[4/4.7] w-full overflow-hidden rounded-[22px] border border-[#E8E8E0] bg-white shadow-elevated sm:w-[88%] sm:ml-auto"
              >
                <SmartImage
                  src="/images/hero-smile.jpg"
                  alt="Natural smiling adult in a calm, sunlit modern dental studio environment"
                  loading="eager"
                  fallbackLabel="Lumora Patient Smile"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Smaller secondary consultation image */}
              <div
                data-aos="zoom-in"
                data-aos-delay="150"
                className="relative z-20 -mt-16 ml-2 w-[62%] overflow-hidden rounded-[16px] border-4 border-[#FAF9F5] bg-white shadow-elevated sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:w-[48%]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SmartImage
                    src="/images/hero-consultation.jpg"
                    alt="Dentist in a warm, reassuring consultation with a patient"
                    loading="eager"
                    fallbackLabel="Dental Consultation"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Floating info panel with custom tooth icon & text */}
              <div
                data-aos="zoom-in"
                data-aos-delay="250"
                className="absolute right-3 top-6 z-20 flex items-center gap-3 rounded-[14px] border border-[#E8E8E0] bg-white/95 px-4 py-3 shadow-soft backdrop-blur-sm sm:right-0 sm:top-10"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#E4EEE8] text-[#23483D]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M7 5.5C5.2 5.5 4 7 4 9.2C4 12.2 5.4 14.3 6.2 17.5C6.7 19.4 7.5 20.5 8.4 20.5C9.4 20.5 9.8 18.6 10.6 16.5C11 15.4 13 15.4 13.4 16.5C14.2 18.6 14.6 20.5 15.6 20.5C16.5 20.5 17.3 19.4 17.8 17.5C18.6 14.3 20 12.2 20 9.2C20 7 18.8 5.5 17 5.5C15.2 5.5 14 6.5 12 6.5C10 6.5 8.8 5.5 7 5.5Z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="font-heading text-xs font-semibold text-[#23483D]">
                    Thoughtful Dental Care
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#78817B]">
                    <Sparkles className="h-3 w-3 text-[#91AFA0]" aria-hidden="true" />
                    Calm studio experience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
