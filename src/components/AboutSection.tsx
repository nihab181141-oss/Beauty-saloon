import { HERO_IMAGES } from '../data/salonData';
import { KnowMoreLink, SectionKicker } from './SalonDecorations';

interface AboutSectionProps {
  onOpenBooking: (preset?: string) => void;
}

export function AboutSection({ onOpenBooking }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-[#F6F1EE] pt-8 pb-0 sm:pt-10 overflow-hidden"
    >
      {/* Subtle decorative curved arc on right side matching mockup */}
      <svg
        viewBox="0 0 420 520"
        fill="none"
        className="hidden lg:block absolute -right-24 top-1/2 -translate-y-1/2 w-[360px] pointer-events-none select-none"
        aria-hidden="true"
      >
        <circle
          cx="220"
          cy="260"
          r="210"
          stroke="#4F5563"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
      </svg>

      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-6">
          {/* Left Text Column */}
          <div className="lg:col-span-5 pb-4 sm:pb-12 lg:pb-16 text-center lg:text-left flex flex-col items-center lg:items-start">
            <SectionKicker align="left">About Us</SectionKicker>

            <h2 className="font-editorial text-[30px] sm:text-[40px] lg:text-[44px] leading-[1.12] text-[#1D2129] text-balance mt-0.5">
              The No 1 Salon in Delhi
            </h2>

            <p className="mt-4 text-[14px] sm:text-[14.5px] text-[#5C626E] leading-[1.7] max-w-[460px]">
              Founded with a quiet commitment to craftsmanship, Shree Salon blends botanical skincare, precision hairstyling, and heritage bridal artistry inside a calm, luminous sanctuary. Every appointment begins with an attentive consultation so your natural features shine effortlessly.
            </p>

            <p className="mt-3 text-[13.5px] sm:text-[14.5px] text-[#707683] leading-[1.7] max-w-[460px]">
              Trusted by brides and regulars across New Delhi for over a decade, our certified stylists use dermatologically tested, cruelty-free formulas that nourish as beautifully as they perform.
            </p>

            <div className="mt-6">
              <KnowMoreLink
                label="Know more"
                onClick={() => onOpenBooking('Studio Tour & Consultation')}
              />
            </div>
          </div>

          {/* Right Bride Portrait Layered Over White Circle */}
          <div className="lg:col-span-7 relative flex items-end justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[470px] lg:max-w-[500px] flex items-end justify-center pt-6 sm:pt-4">
              <div
                aria-hidden="true"
                className="w-[230px] sm:w-[330px] lg:w-[370px] aspect-square rounded-full bg-white shadow-[0_14px_40px_rgba(29,33,41,0.03)] mb-6 sm:mb-10"
              />
              <img
                src={HERO_IMAGES.aboutBride}
                alt="Elegant bride with floral hairpiece holding a bouquet of white tulips"
                referrerPolicy="no-referrer"
                className="absolute bottom-0 w-full max-w-[300px] sm:max-w-[430px] lg:max-w-[460px] h-auto object-contain select-none pointer-events-none translate-y-1 sm:translate-y-2"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
