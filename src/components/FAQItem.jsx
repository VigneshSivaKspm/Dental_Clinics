import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQItem({ item, isOpen, onToggle }) {
  const buttonId = `faq-btn-${item.id}`;
  const panelId = `faq-panel-${item.id}`;

  return (
    <div
      className={`rounded-[12px] border transition-colors duration-200 ${
        isOpen
          ? 'border-[#23483D]/30 bg-white shadow-card'
          : 'border-[#E8E8E0] bg-white/80 hover:border-[#91AFA0]'
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left font-heading text-base font-semibold text-[#29332F] transition-colors hover:text-[#23483D] focus-visible:rounded-[12px] md:px-6 md:py-5 md:text-[17px]"
        >
          <span>{item.question}</span>
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
              isOpen ? 'bg-[#23483D] text-white' : 'bg-[#E4EEE8] text-[#23483D]'
            }`}
          >
            <ChevronDown
              className={`faq-chevron h-4 w-4 ${isOpen ? 'is-open' : ''}`}
              aria-hidden="true"
            />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`faq-content ${isOpen ? 'is-open' : ''}`}
      >
        <div className="faq-content-inner">
          <div className="border-t border-[#E8E8E0]/70 px-5 pb-5 pt-3.5 text-[15px] leading-relaxed text-[#78817B] md:px-6 md:pb-6">
            {item.answer}
          </div>
        </div>
      </div>
    </div>
  );
}
