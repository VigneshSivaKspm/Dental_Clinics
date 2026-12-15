import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DentistCard from '../components/DentistCard';
import { dentists } from '../data/dentists';

export default function DentalTeam() {
  return (
    <section id="dentists" className="lumora-section bg-[#FAF9F5]">
      <div className="lumora-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="OUR DENTAL PROFESSIONALS"
            title="Meet the People Behind Every Smile."
            description="Get to know the fictional dental professional profiles created to demonstrate how a modern dental clinic can introduce its team and areas of expertise."
            aos="fade-up"
          />

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#E8E8E0] bg-white px-4 py-2 text-xs font-medium text-[#78817B] md:self-end"
          >
            <span className="h-2 w-2 rounded-full bg-[#91AFA0]" aria-hidden="true" />
            All profiles below are fictional demonstration profiles
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dentists.map((dentist, index) => (
            <DentistCard key={dentist.id} dentist={dentist} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
