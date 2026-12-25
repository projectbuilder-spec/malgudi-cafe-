import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, MapPin, Lock } from 'lucide-react';
import { CAFE_INFO, getWhatsAppUrl } from '../data/cafeData';

const NAV_LINKS = [
  { label: 'Live Counter', href: '#daily-counter' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0F2E1E]/95 backdrop-blur-md shadow-lg border-b border-[#C89B3C]/25 py-2.5'
          : 'bg-gradient-to-b from-[#0A1F14]/85 via-[#0A1F14]/45 to-transparent py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Malenadu Malgudi Cafe Home"
        >
          <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-[#C89B3C] bg-[#FBF7EE] shadow-md group-hover:scale-105 transition-transform">
            <img
              src="/images/logo.jpg"
              alt="Malenadu Malgudi Cafe Official Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-serif-display text-lg sm:text-xl font-bold text-[#FBF7EE] tracking-wide">
              Malenadu Malgudi Cafe
            </span>
            <span className="flex items-center gap-1 text-[11px] sm:text-xs text-[#DFB963] font-medium">
              <MapPin className="w-3 h-3 shrink-0" />
              Malgudi Amrutha Chaha • Durgigudi
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#FBF7EE]/85 hover:text-[#DFB963] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[1.5px] after:bg-[#C89B3C] after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-[#C89B3C]/40 text-[#FBF7EE] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-[#DFB963]" />
            <span>Admin</span>
          </button>

          <a
            href={getWhatsAppUrl('Hi Malenadu Malgudi Cafe, I would like to place an enquiry / order.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-[#082413] font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#FBF7EE] hover:bg-white/10 transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0F2E1E] border-t border-[#C89B3C]/20 px-4 py-4 shadow-2xl">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#FBF7EE] hover:bg-[#18442D] hover:text-[#DFB963] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-[#DFB963] hover:bg-[#18442D] text-left cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              Admin Login
            </button>
            <div className="pt-2 mt-2 border-t border-white/10 flex flex-col gap-2">
              <a
                href={getWhatsAppUrl('Hi Malenadu Malgudi Cafe, I would like to order / enquire.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-[#082413] font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                CHAT / ORDER ON WHATSAPP
              </a>
              <p className="text-center text-xs text-[#FBF7EE]/70">
                {CAFE_INFO.hours.weekdays} • {CAFE_INFO.hours.sunday}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
