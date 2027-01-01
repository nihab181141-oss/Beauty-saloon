import { Check } from 'lucide-react';
import { PRICING_PLANS, type PricingPlan } from '../data/salonData';
import { SectionKicker } from './SalonDecorations';

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="plans"
      className="bg-[#F6F1EE] pt-8 pb-12 sm:pt-10 sm:pb-14"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center">
        <SectionKicker>Top Packages</SectionKicker>

        <h2 className="font-editorial text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.14] text-[#1D2129] text-balance mt-0.5">
          Best Pricing Plans
        </h2>

        <p className="mt-2 text-[13.5px] sm:text-[14.5px] text-[#5C626E] max-w-[520px] mx-auto leading-relaxed">
          Curated seasonal bundles combining hair, skin, spa therapy, and bridal care at transparent package rates.
        </p>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col items-center px-5 pt-5 pb-6 rounded-[38px] sm:rounded-[110px] transition-transform duration-300 hover:-translate-y-1.5 ${
                plan.featured
                  ? 'bg-[#7A7E92] text-white shadow-[0_18px_40px_rgba(61,66,88,0.2)]'
                  : 'bg-white text-[#1D2129] shadow-[0_12px_28px_rgba(29,33,41,0.06)]'
              }`}
            >
              {/* Soft Blush Circular Price Header */}
              <div className="w-[100px] h-[100px] sm:w-[118px] sm:h-[118px] rounded-full bg-[#F5CBC7] flex items-center justify-center shrink-0">
                <span className="font-editorial text-[34px] sm:text-[38px] leading-none text-[#1D2129] tabular-nums tracking-[-0.01em]">
                  ${plan.price}
                </span>
              </div>

              <h3
                className={`mt-4 sm:mt-5 font-editorial text-[26px] sm:text-[28px] leading-tight ${
                  plan.featured ? 'text-white' : 'text-[#1D2129]'
                }`}
              >
                {plan.name}
              </h3>

              <p
                className={`mt-0.5 text-[12px] ${
                  plan.featured ? 'text-white/75' : 'text-[#7A808D]'
                }`}
              >
                {plan.subtitle}
              </p>

              <ul className="mt-4 space-y-1.5 sm:space-y-2 text-[13px] w-full flex-1 flex flex-col items-center">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={`inline-flex items-center gap-2 ${
                      plan.featured ? 'text-white/95' : 'text-[#5B616E]'
                    }`}
                  >
                    <Check
                      className={`w-3.5 h-3.5 shrink-0 ${
                        plan.featured ? 'text-[#FAD5D1]' : 'text-[#7E8494]'
                      }`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectPlan(plan)}
                className="mt-6 px-7 py-2.5 rounded-full bg-[#F26C63] hover:bg-[#E05950] text-white text-[13px] font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D2129] focus-visible:ring-offset-2"
              >
                See plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
