import React, { useEffect, useState } from 'react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SmartImage from '../components/SmartImage';
import { galleryItems } from '../data/gallery';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeModal = () => setSelectedIndex(null);

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryItems.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeModal();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? galleryItems[selectedIndex] : null;

  return (
    <section id="gallery" className="lumora-section bg-white">
      <div className="lumora-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="SMILE INSPIRATION"
            title="An Inside Look at the Lumora Experience."
            description="A curated visual gallery illustrating welcoming clinical spaces, patient consultations and calm care environments."
            aos="fade-up"
          />
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-xs text-[#78817B] md:text-right"
          >
            Select any photograph to view in lightbox mode.
          </p>
        </div>

        {/* Asymmetric Masonry-inspired Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {galleryItems.map((item, idx) => {
            const layoutMap = [
              'lg:col-span-5 lg:row-span-2 aspect-[4/4.6] lg:aspect-auto lg:h-full min-h-[280px]',
              'lg:col-span-4 aspect-[4/3]',
              'lg:col-span-3 aspect-[4/3]',
              'lg:col-span-3 aspect-[4/3.2]',
              'lg:col-span-4 aspect-[4/3.2]',
              'lg:col-span-12 aspect-[16/7] md:aspect-[21/8]',
            ];
            const cardSizeClass = layoutMap[idx] || 'lg:col-span-4 aspect-[4/3]';

            return (
              <figure
                key={item.id}
                data-aos="zoom-in"
                data-aos-delay={(idx % 3) * 100}
                className={`group relative overflow-hidden rounded-[18px] border border-[#E8E8E0] bg-[#FAF9F5] ${cardSizeClass}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="block h-full w-full text-left focus-visible:outline-none"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="image-zoom-target h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#23483D]/80 via-[#23483D]/10 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                  <div className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#23483D] opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </div>

                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#E4EEE8]">
                      {item.category}
                    </span>
                    <span className="mt-1 block font-heading text-lg font-semibold">
                      {item.title}
                    </span>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B382F]/90 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-[20px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E8E8E0] px-5 py-3.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#23483D]">
                  {activeItem.category}
                </p>
                <p className="font-heading text-base font-semibold text-[#29332F]">
                  {activeItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close gallery lightbox"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E8E0] bg-[#FAF9F5] text-[#29332F] transition-colors hover:bg-[#E4EEE8]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#FAF9F5]">
              <SmartImage
                src={activeItem.image}
                alt={activeItem.alt}
                fallbackLabel={activeItem.title}
                className="h-full w-full object-cover object-center"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous gallery photograph"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#23483D] shadow-md transition-colors hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next gallery photograph"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#23483D] shadow-md transition-colors hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-[#FAF9F5] px-5 py-3 text-xs text-[#78817B]">
              {activeItem.alt}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
