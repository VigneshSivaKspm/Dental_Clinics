import React from 'react';
import { Phone, Clock, MapPin, Sparkles } from 'lucide-react';

export default function TopBar() {
  return (
    <div
      className="bg-[#23483D] text-white"
      role="region"
      aria-label="Clinic summary information"
    >
      <div className="lumora-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5 text-xs tracking-wide text-[#FAF9F5]/90">
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Sparkles className="h-3.5 w-3.5 text-[#91AFA0]" aria-hidden="true" />
            Patient-Centred Dental Care
          </span>
          <span
            className="hidden h-3 w-px bg-white/20 sm:inline-block"
            aria-hidden="true"
          />
          <span className="hidden text-[#E4EEE8] sm:inline-flex">
            Modern Smile Solutions
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-[#91AFA0]" aria-hidden="true" />
            <span>+91 XXXXX XXXXX</span>
          </span>
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <Clock className="h-3.5 w-3.5 text-[#91AFA0]" aria-hidden="true" />
            <span>Mon – Sat</span>
          </span>
          <span className="hidden items-center gap-1.5 lg:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-[#91AFA0]" aria-hidden="true" />
            <span>Coimbatore, Tamil Nadu</span>
          </span>
        </div>
      </div>
    </div>
  );
}
