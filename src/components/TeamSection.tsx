import { TEAM_MEMBERS, type TeamMember } from '../data/salonData';
import { SectionKicker } from './SalonDecorations';

interface TeamSectionProps {
  onSelectMember: (member: TeamMember) => void;
}

export function TeamSection({ onSelectMember }: TeamSectionProps) {
  return (
    <section
      id="team"
      className="bg-[#F6F1EE] pt-8 pb-12 sm:pt-10 sm:pb-14"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center">
        <SectionKicker>Our Team</SectionKicker>

        <h2 className="font-editorial text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.14] text-[#1D2129] text-balance mt-0.5">
          Our Team Make Our Vision Clear
        </h2>

        <p className="mt-2 text-[13.5px] sm:text-[14.5px] text-[#5C626E] max-w-[520px] mx-auto leading-relaxed">
          Meet the certified makeup directors, colorists, and skincare specialists dedicated to thoughtful craft.
        </p>

        <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-6 sm:gap-7">
          {TEAM_MEMBERS.map((member) => (
            <button
              key={member.id}
              type="button"
              onClick={() => onSelectMember(member)}
              className="group flex flex-col items-center text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63] rounded-2xl p-1 last:col-span-2 sm:last:col-span-1"
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-[144px] lg:h-[144px] rounded-full overflow-hidden shadow-[0_10px_24px_rgba(29,33,41,0.08)] transition-transform duration-300 group-hover:-translate-y-1.5 bg-white">
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="mt-3 sm:mt-4 font-editorial text-[19px] sm:text-[22px] leading-tight text-[#1D2129] group-hover:text-[#F26C63] transition-colors">
                {member.name}
              </h3>

              <span className="mt-0.5 text-[11.5px] sm:text-[12px] text-[#6A707D]">
                {member.role}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
