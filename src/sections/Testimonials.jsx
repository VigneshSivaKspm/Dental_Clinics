import React from 'react';
import SectionHeading from '../components/SectionHeading';
import TestimonialCard from '../components/TestimonialCard';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section className="lumora-section bg-[#FAF9F5]">
      <div className="lumora-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="PATIENT STORIES"
            title="Experiences That Make Smiles Brighter."
            description="Illustrative sample visitor reflections demonstrating how patient feedback can be presented with clarity and warmth."
            aos="fade-up"
          />

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#E8E8E0] bg-white px-4 py-2 text-xs font-medium text-[#78817B] md:self-end"
          >
            <span className="h-2 w-2 rounded-full bg-[#91AFA0]" aria-hidden="true" />
            Fictional demonstration testimonials
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, idx) => (
            <TestimonialCard key={item.id} testimonial={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
