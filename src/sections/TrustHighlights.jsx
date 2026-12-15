import React from 'react';
import { trustHighlights } from '../data/features';
import FeatureCard from '../components/FeatureCard';

export default function TrustHighlights() {
  return (
    <section
      aria-label="Core Dental Care Pillars"
      className="border-y border-[#E8E8E0] bg-white py-8 md:py-10"
    >
      <div className="lumora-container">
        <div className="grid grid-cols-1 gap-4 divide-y divide-[#E8E8E0] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {trustHighlights.map((item, idx) => (
            <FeatureCard
              key={item.id}
              title={item.title}
              description={item.description}
              iconName={item.iconName}
              index={idx}
              variant="trust"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
