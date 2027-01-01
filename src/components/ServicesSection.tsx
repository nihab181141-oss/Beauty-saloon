import { SALON_SERVICES, type SalonService } from '../data/salonData';
import {
  KnowMoreLink,
  PalmLeafRightSilhouette,
  SectionKicker,
} from './SalonDecorations';

interface ServicesSectionProps {
  onSelectService: (service: SalonService) => void;
  onOpenBooking: (preset?: string) => void;
}

export function ServicesSection({
  onSelectService,
  onOpenBooking,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative bg-[#F6F1EE] pt-8 pb-12 sm:pt-12 sm:pb-16 overflow-hidden"
    >
      <PalmLeafRightSilhouette className="hidden md:block absolute -right-10 -top-8 w-44 lg:w-56 opacity-85" />

      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 relative z-10 text-center">
        <SectionKicker>Our Services</SectionKicker>

        <h2 className="font-editorial text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.14] text-[#1D2129] text-balance mt-0.5">
          We make sure you look appealing
        </h2>

        <p className="mt-2 text-[13.5px] sm:text-[14.5px] text-[#5C626E] max-w-[520px] mx-auto leading-relaxed">
          From silky hair transformations to soothing botanical facials and regal bridal artistry, every ritual is tailored around you.
        </p>

        <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 sm:gap-6 lg:gap-7">
          {SALON_SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service)}
              className="group flex flex-col items-center text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63] rounded-3xl p-1"
            >
              <div
                className="w-full max-w-[180px] sm:max-w-[228px] aspect-[3/3.6] rounded-[999px] overflow-hidden shadow-[0_12px_28px_rgba(29,33,41,0.08)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
                style={{ backgroundColor: service.bgTone }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <h3 className="mt-3.5 sm:mt-5 font-editorial text-[19px] sm:text-[24px] leading-snug text-[#1D2129] group-hover:text-[#F26C63] transition-colors">
                {service.title}
              </h3>

              <span className="mt-0.5 text-[11.5px] sm:text-[12.5px] text-[#6B7280] tabular-nums">
                {service.duration} · {service.price}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <KnowMoreLink
            label="Know more"
            onClick={() => onOpenBooking('Full Salon Consultation')}
          />
        </div>
      </div>
    </section>
  );
}
