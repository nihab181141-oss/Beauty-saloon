import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { NAV_LINKS } from '../data/salonData';
import { ShreeLogo, WaveCreamToBlush } from './SalonDecorations';

export function FooterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailPattern.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage('Thank you for subscribing to Shree Salon updates.');
    setEmail('');
  };

  return (
    <footer id="contact" className="relative w-full">
      <WaveCreamToBlush />

      {/* Main Blush Footer Surface */}
      <div className="bg-[#F4CDCA] pt-2 pb-6 px-4 sm:px-6">
        <div className="max-w-[1160px] mx-auto">
          {/* Newsletter Pill Bar */}
          <form
            onSubmit={handleSubscribe}
            noValidate
            className="max-w-[700px] mx-auto -mt-8 sm:-mt-10 relative z-20 bg-white rounded-full p-1.5 sm:p-2 shadow-[0_14px_34px_rgba(140,86,82,0.16)] flex items-center gap-2 border border-[#F2E5E3]"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Your Email Address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="Your Email Address"
              className="flex-1 min-w-0 bg-transparent px-4 sm:px-6 py-2 text-[13.5px] sm:text-[14.5px] text-[#1D2129] placeholder:text-[#9CA2AF] focus:outline-none font-editorial tracking-[0.02em]"
            />
            <button
              type="submit"
              className="px-5 sm:px-8 py-2.5 sm:py-3 rounded-full bg-[#F26C63] hover:bg-[#E05950] text-white text-[13px] sm:text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D2129]"
            >
              Subscribe
            </button>
          </form>

          {/* Newsletter Status Message */}
          <div className="mt-2 min-h-[20px] text-center">
            {status === 'error' && (
              <p className="text-[12.5px] font-medium text-[#9F251E]" role="alert">
                {message}
              </p>
            )}
            {status === 'success' && (
              <p
                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#216E39]"
                role="status"
              >
                <Check className="w-4 h-4" />
                {message}
              </p>
            )}
          </div>

          {/* Center Emblem with Gentle Hairline Divider */}
          <div className="mt-8 sm:mt-10 relative flex items-center justify-center">
            <div aria-hidden="true" className="w-full h-px bg-[#DFB5B2]" />
            <a
              href="#home"
              aria-label="Back to top — Shree Salon"
              className="absolute bg-[#F4CDCA] px-4 py-1 flex flex-col items-center gap-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26C63] rounded-full"
            >
              <ShreeLogo size="lg" />
              <span className="font-editorial text-[15px] tracking-[0.06em] text-[#2B2F39]">
                Shree Salon
              </span>
            </a>
          </div>

          {/* Bottom Bar: Socials, Nav Links, Copyright */}
          <div className="mt-14 sm:mt-16 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                {
                  name: 'Facebook',
                  href: 'https://facebook.com',
                  icon: (
                    <path
                      d="M14 8.5h-2.2V7c0-.7.5-.9.9-.9h1.2V4h-1.8C9.9 4 9.2 5.3 9.2 6.8v1.7H7.5V11h1.7v6h2.6v-6h1.9l.3-2.5Z"
                      fill="currentColor"
                    />
                  ),
                },
                {
                  name: 'Twitter',
                  href: 'https://x.com',
                  icon: (
                    <path
                      d="M16.5 6.8c-.4.2-.8.3-1.3.4.5-.3.8-.7 1-1.2-.4.2-.9.4-1.4.5-.4-.4-1-.7-1.6-.7-1.2 0-2.2 1-2.2 2.2 0 .2 0 .3.1.5-1.8-.1-3.4-1-4.5-2.3-.2.3-.3.7-.3 1.1 0 .8.4 1.5 1 1.9-.4 0-.7-.1-1-.3v.1c0 1.1.8 2 1.8 2.2-.2.1-.4.1-.6.1-.1 0-.3 0-.4-.1.3.9 1.1 1.5 2.1 1.5-.8.6-1.7.9-2.8.9H5c1 .6 2.1 1 3.4 1 4.1 0 6.3-3.4 6.3-6.3v-.3c.4-.3.8-.7 1.1-1.1Z"
                      fill="currentColor"
                    />
                  ),
                },
                {
                  name: 'LinkedIn',
                  href: 'https://linkedin.com',
                  icon: (
                    <path
                      d="M7.8 9.2H5.5v7.1h2.3V9.2Zm-1.15-3.4c-.75 0-1.35.6-1.35 1.3s.6 1.3 1.35 1.3S8 7.8 8 7.1s-.6-1.3-1.35-1.3Zm5.15 3.4H9.6v7.1h2.2v-3.7c0-1 .45-1.6 1.25-1.6s1.15.6 1.15 1.6v3.7h2.2v-4.2c0-2-1-3-2.55-3-1 0-1.65.5-2.05 1.1v-.9Z"
                      fill="currentColor"
                    />
                  ),
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="w-8 h-8 rounded-full bg-[#3A3538] hover:bg-[#F26C63] text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D2129]"
                >
                  <svg viewBox="0 0 22 22" className="w-4 h-4" fill="none" aria-hidden="true">
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>

            {/* Footer Navigation */}
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[12.5px] font-medium text-[#4D3E3E] hover:text-[#1D2129] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Copyright */}
            <p className="text-[12px] text-[#5D4C4C] text-center md:text-right">
              &copy; 2027 Shree Salon. All Rights Reserved
            </p>
          </div>

          {/* Required attribution line */}
          <div className="mt-5 pt-4 border-t border-[#DFB5B2]/80 text-center">
            <p className="text-[12px] font-medium tracking-[0.02em] text-[#4C3D3D]">
              Made by Floraxen Labs.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
