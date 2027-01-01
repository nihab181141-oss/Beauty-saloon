import { useState } from 'react';
import { TESTIMONIALS } from '../data/salonData';
import {
  SparkleStar,
  WaveBlushToCream,
  WaveCreamToBlush,
} from './SalonDecorations';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = TESTIMONIALS[activeIndex];

  // Four peripheral floating avatars mapped to exact mockup positions
  const floatPositions = [
    { idx: 1, className: 'top-8 left-[5%] lg:left-[8%] w-14 h-14' },
    { idx: 2, className: 'bottom-16 left-[11%] lg:left-[15%] w-16 h-16' },
    { idx: 4, className: 'top-10 right-[12%] lg:right-[15%] w-11 h-11' },
    { idx: 3, className: 'bottom-20 right-[6%] lg:right-[9%] w-14 h-14' },
  ];

  return (
    <section aria-label="Client Testimonials" className="relative w-full">
      <WaveCreamToBlush />

      <div className="relative bg-[#F4CDCA] pt-5 pb-7 sm:pt-8 sm:pb-10 overflow-hidden">
        {/* Decorative 4-point slate stars */}
        <SparkleStar
          size={24}
          className="hidden md:block absolute top-10 left-[24%] opacity-85"
        />
        <SparkleStar
          size={22}
          className="hidden md:block absolute bottom-12 right-[22%] opacity-85"
        />

        {/* Floating clickable peripheral client avatars */}
        {floatPositions.map(({ idx, className }) => {
          const item = TESTIMONIALS[idx];
          const isCurrent = activeIndex === idx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View review by ${item.name}`}
              className={`hidden md:block absolute ${className} rounded-full overflow-hidden border-2 transition-all duration-200 cursor-pointer hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D2129] ${
                isCurrent
                  ? 'border-[#F26C63] ring-4 ring-white/60 scale-105'
                  : 'border-white/80 shadow-md opacity-95'
              }`}
            >
              <img
                src={item.avatar}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}

        <div className="max-w-[740px] mx-auto px-4 sm:px-6 text-center relative z-10">
          {/* Quote Circle Icon */}
          <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-[#F8DFDC] mx-auto flex items-center justify-center shadow-sm">
            <svg
              viewBox="0 0 36 28"
              fill="none"
              className="w-6 h-5 sm:w-7 sm:h-6 text-[#1D2129]"
              aria-hidden="true"
            >
              <path
                d="M13.2 4.5H5.5C4.1 4.5 3 5.6 3 7v7.5C3 15.9 4.1 17 5.5 17H9c0 3-1.6 5.4-4.2 6.6l1.3 2.4C11 24 14 19.8 14 14.2V7c0-1.4-1.1-2.5-2.5-2.5H13.2ZM30.5 4.5h-7.7c-1.4 0-2.5 1.1-2.5 2.5v7.5c0 1.4 1.1 2.5 2.5 2.5h3.5c0 3-1.6 5.4-4.2 6.6l1.3 2.4c4.9-2 7.9-6.2 7.9-11.8V7c0-1.4-1.1-2.5-2.5-2.5Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <blockquote className="mt-4 sm:mt-5 text-[14px] sm:text-[16px] leading-[1.7] text-[#2F3541] min-h-[60px] flex items-center justify-center transition-opacity duration-200">
            &ldquo;{active.quote}&rdquo;
          </blockquote>

          <div className="mt-5 sm:mt-6 flex flex-col items-center">
            <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-full overflow-hidden border-[3px] border-white shadow-md bg-[#F8DFDC]">
              <img
                src={active.avatar}
                alt={active.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-2 text-[13.5px] font-semibold text-[#232732]">
              {active.name}
            </p>
            <p className="text-[11.5px] text-[#5D5356] mt-0.5">{active.role}</p>

            {/* Pagination dots */}
            <div className="mt-3 flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show testimonial ${idx + 1} from ${item.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-5 h-2 bg-[#4A4F60]'
                      : 'w-2 h-2 bg-[#4A4F60]/45 hover:bg-[#4A4F60]/75'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <WaveBlushToCream />
    </section>
  );
}
