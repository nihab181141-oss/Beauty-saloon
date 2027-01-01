import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/salonData';
import { ShreeLogo } from './SalonDecorations';

interface HeaderProps {
  onOpenBooking: (preset?: string) => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F6F1EE]/95 backdrop-blur-md border-b border-[#E7DBD5]'
          : 'bg-[#F6F1EE]/95 border-b border-[#EDE4DE]'
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 sm:h-[70px] flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#home"
          className="whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63] rounded-md"
          aria-label="Shree Salon Home"
        >
          <ShreeLogo size="sm" />
        </a>

        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <nav aria-label="Primary navigation" className="flex items-center gap-5 lg:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-medium text-[#3A3F4B] hover:text-[#F26C63] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="px-5 py-2.5 text-[13px] font-medium text-[#E8665D] border border-[#E8665D]/80 rounded-full hover:bg-[#F26C63] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63]"
          >
            Book Your Seat
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden w-11 h-11 rounded-full border border-[#E4D6CE] flex items-center justify-center text-[#1D2129] hover:border-[#F26C63] hover:text-[#F26C63] transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#F6F1EE] border-t border-[#E7DBD5] px-5 pt-4 pb-6 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 px-2 text-[15px] font-medium text-[#2A2F3A] hover:text-[#F26C63] border-b border-[#EDE3DC] last:border-b-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="mt-4 w-full py-3 text-[14px] font-medium text-white bg-[#F26C63] hover:bg-[#E05950] rounded-full transition-colors cursor-pointer"
          >
            Book Your Seat
          </button>
        </div>
      )}
    </header>
  );
}
