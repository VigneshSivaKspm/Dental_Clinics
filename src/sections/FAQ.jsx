import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import FAQItem from '../components/FAQItem';
import { faqs } from '../data/faqs';

export default function FAQ() {
  const [openId, setOpenId] = useState(faqs[0].id);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="lumora-section border-t border-[#E8E8E0] bg-white">
      <div className="lumora-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="NEED TO KNOW"
              title="Your Dental Questions, Answered."
              description="Clear, patient-friendly answers to common questions about the Lumora Dental Studio website concept and general dental care themes."
              aos="fade-up"
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-8">
            <div className="space-y-3.5">
              {faqs.map((item) => (
                <FAQItem
                  key={item.id}
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={() => handleToggle(item.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
