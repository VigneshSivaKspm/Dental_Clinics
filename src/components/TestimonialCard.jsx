import React from 'react';
import { Quote, Smile } from 'lucide-react';

export default function TestimonialCard({ testimonial, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={index * 100}
      className="flex h-full flex-col justify-between rounded-[16px] border border-[#E8E8E0] bg-white p-7 shadow-card md:p-8"
    >
      <div>
        <div className="mb-6 flex items-center justify-between">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E4EEE8] text-[#23483D]">
            <Quote className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F5] px-3 py-1 text-[11px] font-medium text-[#78817B]">
            <Smile className="h-3.5 w-3.5 text-[#91AFA0]" aria-hidden="true" />
            Fictional Demo Story
          </span>
        </div>

        <blockquote className="font-body text-base leading-relaxed text-[#29332F] md:text-[17px]">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>
      </div>

      <footer className="mt-7 border-t border-[#E8E8E0] pt-4">
        <p className="font-heading text-sm font-semibold text-[#23483D]">
          {testimonial.author}
        </p>
        <p className="mt-0.5 font-body text-xs text-[#78817B]">
          {testimonial.context}
        </p>
      </footer>
    </article>
  );
}
