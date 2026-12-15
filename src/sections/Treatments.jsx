import React from 'react';
import SectionHeading from '../components/SectionHeading';
import TreatmentCard from '../components/TreatmentCard';
import { treatments } from '../data/treatments';

export default function Treatments() {
  return (
    <section id="treatments" className="lumora-section bg-white">
      <div className="lumora-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="OUR TREATMENTS"
            title="Complete Dental Care for Every Smile."
            description="Explore a range of dental care services designed to support everyday oral health, restorative needs and smile aesthetics."
            aos="fade-up"
          />

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="max-w-xs text-xs leading-relaxed text-[#78817B] md:text-right"
          >
            Illustrative dental service categories presented for demonstration.
            Treatment suitability always requires individual clinical evaluation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {treatments.map((treatment, index) => (
            <TreatmentCard
              key={treatment.id}
              treatment={treatment}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
