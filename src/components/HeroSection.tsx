import { HERO_IMAGES } from '../data/salonData';
import {
  KnowMoreLink,
  PalmLeafLeft,
  SafeSealBadge,
  SparkleStar,
} from './SalonDecorations';

interface HeroSectionProps {
  onOpenBooking: (preset?: string) => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#F6F1EE] pt-6 pb-10 sm:pt-8 sm:pb-14 lg:pt-10 lg:pb-16 overflow-hidden"
    >
      <PalmLeafLeft className="hidden sm:block absolute -left-8 -bottom-14 w-36 md:w-44 lg:w-52 opacity-90 z-10" />

      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
          {/* Left Headline Block */}
          <div className="lg:col-span-4 text-center lg:text-left flex flex-col items-center lg:items-start">
            <h1 className="font-editorial font-normal text-[46px] sm:text-[60px] lg:text-[70px] leading-[1.02] tracking-[-0.01em] text-[#1D2129]">
              Beauty
              <br />
              Says
              <br />
              <span className="text-[#F26C63]">Everything</span>
            </h1>

            <div className="mt-5 sm:mt-8 flex items-center gap-5">
              <KnowMoreLink href="#services" label="Know more" />
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="mt-4 sm:hidden px-6 py-2.5 text-[13.5px] font-medium bg-[#F26C63] text-white rounded-full hover:bg-[#E05950] transition-colors cursor-pointer"
            >
              Book Your Seat
            </button>
          </div>

          {/* Center-Right Signature Collage */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[540px] lg:max-w-[560px] min-h-[300px] sm:min-h-[390px] lg:min-h-[420px] flex items-center justify-center">
              {/* Top-Right Decorative 4-Point Stars */}
              <SparkleStar
                size={26}
                className="hidden sm:block absolute -top-2 right-8 lg:right-2 opacity-90"
              />
              <SparkleStar
                size={16}
                className="hidden sm:block absolute top-8 -right-2 lg:-right-5 opacity-90"
              />
              {/* Bottom-Left Decorative Star */}
              <SparkleStar
                size={22}
                className="hidden sm:block absolute bottom-0 left-0 sm:-left-4 opacity-90"
              />

              {/* Coral Backdrop Blob */}
              <div
                aria-hidden="true"
                className="absolute left-6 sm:left-8 top-1 sm:top-0 w-[64%] sm:w-[58%] max-w-[300px] aspect-[3/3.9] bg-[#F26C63] rounded-t-[170px] rounded-bl-[170px] rounded-br-[22px]"
              />

              {/* Primary Tall Arch Image: Woman with Cucumber Mask */}
              <div className="relative z-10 flex items-end gap-4 sm:gap-5 w-full justify-center">
                <div className="relative w-[62%] sm:w-[54%] max-w-[280px] aspect-[3/3.8] rounded-t-[150px] rounded-b-[14px] overflow-hidden shadow-[0_18px_42px_rgba(29,33,41,0.1)] bg-[#F7DCD9] mt-5 sm:mt-8 ml-0 sm:ml-6">
                  <img
                    src={HERO_IMAGES.cucumber}
                    alt="Woman wearing white hair towel and facial mask holding a fresh cucumber slice"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Secondary Tall Oval Image with Circular Text Ring */}
                <div className="relative w-[34%] max-w-[180px] hidden sm:flex items-center justify-center mb-3">
                  <svg
                    viewBox="0 0 260 320"
                    className="absolute -inset-5 w-[calc(100%+40px)] h-[calc(100%+40px)] pointer-events-none select-none"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="heroOvalTextPath"
                        d="M 130, 18 A 104,136 0 1,1 129.9,18"
                      />
                    </defs>
                    <text
                      fill="#DF6B63"
                      fontSize="12.2"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      letterSpacing="0.8"
                    >
                      <textPath href="#heroOvalTextPath" startOffset="0%">
                        Luxury Hair • Bridal Makeup • Glowing Skin Care • Organic Spa Rituals •
                      </textPath>
                    </text>
                  </svg>

                  <div className="relative w-full aspect-[3/4.2] rounded-full overflow-hidden shadow-[0_16px_36px_rgba(29,33,41,0.08)] bg-[#EDE5DF]">
                    <img
                      src={HERO_IMAGES.palm}
                      alt="Smiling woman with glowing skin holding a fresh green palm leaf"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Mobile Companion Oval Preview */}
              <div className="sm:hidden absolute right-1 bottom-2 w-24 aspect-[3/4] rounded-full overflow-hidden border-[3px] border-[#F6F1EE] shadow-md z-20 bg-[#EDE5DF]">
                <img
                  src={HERO_IMAGES.palm}
                  alt="Smiling woman with glowing skin holding a fresh green palm leaf"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Overlapping Trust Seal Badge */}
              <SafeSealBadge className="absolute left-1 sm:left-6 bottom-0 z-30" />
            </div>
          </div>

          {/* Right Vertical Scroll Down Indicator */}
          <div className="hidden lg:flex lg:col-span-1 justify-end items-center self-stretch">
            <a
              href="#services"
              className="group flex flex-col items-center gap-3 text-[#F26C63] hover:text-[#E05950] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63] rounded"
              aria-label="Scroll down to services"
            >
              <span className="text-[11px] font-medium tracking-[0.38em] uppercase [writing-mode:vertical-rl] select-none">
                Scroll Down
              </span>
              <span className="w-[1px] h-20 bg-[#F26C63]/70 relative flex items-end justify-center group-hover:h-24 transition-all duration-200">
                <span className="block w-1.5 h-1.5 border-r border-b border-[#F26C63] rotate-45 translate-y-[2px]" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
