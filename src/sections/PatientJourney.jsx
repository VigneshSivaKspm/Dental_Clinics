import React from 'react';
import SectionHeading from '../components/SectionHeading';
import IconResolver from '../components/IconResolver';
import SmartImage from '../components/SmartImage';
import { patientJourneySteps } from '../data/features';

export default function PatientJourney() {
  return (
    <section className="lumora-section border-t border-[#E8E8E0] bg-white">
      <div className="lumora-container">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="YOUR SMILE JOURNEY"
              title="Small Steps Towards a Healthier Smile."
              description="An illustrative four-step patient journey showing how modern dental practices communicate consultation, assessment, care planning and follow-up."
              aos="fade-up"
            />
          </div>

          <div
            data-aos="fade-left"
            className="flex items-center gap-4 rounded-[14px] border border-[#E8E8E0] bg-[#FAF9F5] p-3.5 lg:col-span-5"
          >
            <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[10px] bg-[#E4EEE8]">
              <SmartImage
                src="/images/journey-consultation.jpg"
                alt="Dentist consulting calmly with a patient in a bright studio"
                fallbackLabel="Patient Journey"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#23483D]">
                Illustrative Workflow
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#78817B]">
                This sequence represents an illustrative patient journey concept,
                not an active appointment or clinical workflow.
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Timeline on Desktop / Vertical Timeline on Mobile */}
        <div className="relative mt-14">
          {/* Desktop horizontal connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-9 hidden h-px bg-[#E8E8E0] lg:block"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {patientJourneySteps.map((item, idx) => (
              <div
                key={item.step}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className={`relative flex flex-col rounded-[16px] border p-6 transition-shadow hover:shadow-soft ${
                  idx % 2 === 0
                    ? 'border-[#E8E8E0] bg-[#FAF9F5]'
                    : 'border-[#E8E8E0] bg-white'
                }`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#91AFA0]/40 bg-[#E4EEE8] text-[#23483D]">
                    <IconResolver name={item.iconName} className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-3xl font-bold text-[#91AFA0]/60">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-semibold text-[#29332F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#78817B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
