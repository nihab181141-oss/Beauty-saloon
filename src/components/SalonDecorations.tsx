import { Check } from 'lucide-react';

interface ShreeLogoProps {
  size?: 'sm' | 'lg';
}

export function ShreeLogo({ size = 'sm' }: ShreeLogoProps) {
  const isLarge = size === 'lg';
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={isLarge ? 'w-16 h-16 shrink-0' : 'w-10 h-10 shrink-0'}
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="30" fill="#F9E4E1" stroke="#F26C63" strokeWidth="1" strokeOpacity="0.4" />
        <path
          d="M32 14C36 22 44 26 44 34C44 41.5 38.6 46 32 46C25.4 46 20 41.5 20 34C20 26 28 22 32 14Z"
          fill="#F26C63"
          fillOpacity="0.22"
        />
        <path
          d="M32 18C34.8 24.4 40 27.6 40 33.8C40 38.8 36.4 42.5 32 42.5C27.6 42.5 24 38.8 24 33.8C24 27.6 29.2 24.4 32 18Z"
          stroke="#E05950"
          strokeWidth="1.5"
        />
        <path
          d="M21 37C16 34.5 14.5 29.5 15.5 25.5C19.5 26 23.5 29 25 34"
          stroke="#7B7F94"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M43 37C48 34.5 49.5 29.5 48.5 25.5C44.5 26 40.5 29 39 34"
          stroke="#7B7F94"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="32" cy="33" r="3.2" fill="#E05950" />
      </svg>
      {!isLarge && (
        <span className="font-editorial text-[22px] tracking-[0.02em] text-[#1D2129] whitespace-nowrap shrink-0">
          Shree <span className="text-[#F26C63]">Salon</span>
        </span>
      )}
    </span>
  );
}

interface SectionKickerProps {
  children: string;
  align?: 'center' | 'left';
}

export function SectionKicker({ children, align = 'center' }: SectionKickerProps) {
  return (
    <div
      className={`relative inline-flex items-center ${
        align === 'center' ? 'justify-center mx-auto' : 'justify-start'
      } mb-3`}
    >
      <span
        aria-hidden="true"
        className={`absolute ${
          align === 'center' ? '-left-3' : '-left-3.5'
        } top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#F5CFCB]/85`}
      />
      <span className="relative z-10 font-editorial text-[21px] sm:text-[23px] leading-none text-[#E9675E] tracking-[0.01em] whitespace-nowrap">
        {children}
      </span>
    </div>
  );
}

interface KnowMoreLinkProps {
  label?: string;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export function KnowMoreLink({
  label = 'Know more',
  onClick,
  href,
  className = '',
}: KnowMoreLinkProps) {
  const inner = (
    <span className="group inline-flex flex-col items-start gap-1 cursor-pointer select-none">
      <span className="font-editorial text-[19px] sm:text-[21px] leading-tight text-[#1D2129] group-hover:text-[#F26C63] transition-colors whitespace-nowrap">
        {label}
      </span>
      <span className="inline-flex items-center pl-8 sm:pl-10 -mt-1.5">
        <span className="w-14 sm:w-16 h-[1px] bg-[#F26C63]/80 group-hover:w-20 transition-all duration-200" />
        <span className="-ml-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#F26C63]/75 flex items-center justify-center text-[#F26C63] group-hover:bg-[#F26C63] group-hover:text-white transition-colors duration-200">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="w-3.5 h-3.5"
            aria-hidden="true"
          >
            <path
              d="M3 8h10m0 0-3-3m3 3-3 3"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63] rounded-md ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63] rounded-md ${className}`}
    >
      {inner}
    </button>
  );
}

interface SparkleStarProps {
  className?: string;
  size?: number;
}

export function SparkleStar({ className = '', size = 28 }: SparkleStarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 1C16.9 10.2 21.8 15.1 31 16C21.8 16.9 16.9 21.8 16 31C15.1 21.8 10.2 16.9 1 16C10.2 15.1 15.1 10.2 16 1Z"
        fill="#666C7C"
      />
    </svg>
  );
}

export function SafeSealBadge({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#F9F6F4] shadow-[0_12px_30px_rgba(29,33,41,0.1)] flex items-center justify-center border border-white ${className}`}
      aria-label="100% Safe and Trusted Professional Services"
    >
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path
            id="sealTextCircle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#22262E"
          fontSize="9.6"
          fontWeight="600"
          letterSpacing="1.65"
        >
          <textPath href="#sealTextCircle" startOffset="0%">
            100% Safe &amp; Trusted • Professional Services •
          </textPath>
        </text>
      </svg>
      <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#E8F6EC] flex items-center justify-center text-[#1FA34A]">
        <Check className="w-5 h-5 stroke-[3]" />
      </span>
    </div>
  );
}

export function PalmLeafLeft({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M-10 210C30 140 82 78 158 18"
        stroke="#4D6B44"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {[
        'M20 175 C5 135 12 95 24 68 C30 100 32 135 28 168 Z',
        'M42 148 C30 102 42 58 60 32 C62 72 56 112 48 144 Z',
        'M68 120 C62 74 78 38 96 14 C94 56 86 92 74 118 Z',
        'M96 92 C98 54 114 26 130 8 C124 44 114 74 102 90 Z',
        'M122 64 C132 36 148 20 164 8 C154 34 140 52 126 64 Z',
        'M22 184 C64 176 106 154 134 130 C96 144 62 158 26 174 Z',
        'M44 156 C86 148 126 122 154 96 C118 112 82 128 48 148 Z',
        'M68 128 C108 116 144 92 170 68 C134 84 100 102 72 120 Z',
        'M94 98 C128 84 156 62 176 42 C146 58 120 74 96 90 Z',
        'M118 70 C142 58 162 42 178 26 C156 40 136 54 120 66 Z',
      ].map((d, idx) => (
        <path key={idx} d={d} fill="#4D6B44" fillOpacity={0.82 - idx * 0.025} />
      ))}
    </svg>
  );
}

export function PalmLeafRightSilhouette({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M190 210C150 140 98 78 22 18"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      {[
        'M160 175 C175 135 168 95 156 68 C150 100 148 135 152 168 Z',
        'M138 148 C150 102 138 58 120 32 C118 72 124 112 132 144 Z',
        'M112 120 C118 74 102 38 84 14 C86 56 94 92 106 118 Z',
        'M84 92 C82 54 66 26 50 8 C56 44 66 74 78 90 Z',
        'M158 184 C116 176 74 154 46 130 C84 144 118 158 154 174 Z',
        'M136 156 C94 148 54 122 26 96 C62 112 98 128 132 148 Z',
        'M112 128 C72 116 36 92 10 68 C46 84 80 102 108 120 Z',
      ].map((d, idx) => (
        <path key={idx} d={d} fill="#FFFFFF" fillOpacity={0.72} />
      ))}
    </svg>
  );
}

export function WaveCreamToBlush() {
  return (
    <div className="w-full overflow-hidden leading-none bg-[#F6F1EE] -mb-px">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-12 lg:h-16 block"
        aria-hidden="true"
      >
        <path
          d="M0,18 C360,115 1080,115 1440,18 L1440,120 L0,120 Z"
          fill="#F4CDCA"
        />
      </svg>
    </div>
  );
}

export function WaveBlushToCream() {
  return (
    <div className="w-full overflow-hidden leading-none bg-[#F4CDCA] -mt-px">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-12 lg:h-16 block"
        aria-hidden="true"
      >
        <path
          d="M0,104 C360,8 1080,8 1440,104 L1440,120 L0,120 Z"
          fill="#F6F1EE"
        />
      </svg>
    </div>
  );
}
