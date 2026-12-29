import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Lock, Coffee } from 'lucide-react';
import { CAFE_INFO, getWhatsAppUrl } from '../data/cafeData';

interface NavbarProps {
  onOpenAdmin: () => void;
  onOpenFranchise: () => void;
  onOpenMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAdmin,
  onOpenFranchise,
  onOpenMenu,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 inset-x-0 z-50 transition-all duration-300 bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#E5DEC9] ${
        scrolled ? 'shadow-md py-2.5' : 'py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left Navigation */}
        <nav className="hidden lg:flex items-center gap-2" aria-label="Primary Navigation">
          <a
            href="#hero"
            className="px-4 py-2 rounded-lg text-sm font-medium border border-[#0F3D2E] text-[#0F3D2E] bg-white"
          >
            Home
          </a>
          <button
            type="button"
            onClick={onOpenMenu}
            className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#2C1810]/80 hover:text-[#0F3D2E] hover:bg-[#EFE8D8] transition-colors cursor-pointer"
          >
            Menu
          </button>
          <a
            href="#space-collage"
            className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#2C1810]/80 hover:text-[#0F3D2E] hover:bg-[#EFE8D8] transition-colors"
          >
            Our Space
          </a>
          <a
            href="#events"
            className="px-3.5 py-2 rounded-lg text-sm font-semibold text-[#C2593F] hover:bg-[#EFE8D8] transition-colors"
          >
            Events
          </a>
          <a
            href="#contact"
            className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#2C1810]/80 hover:text-[#0F3D2E] hover:bg-[#EFE8D8] transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Center Brand Logo */}
        <a
          href="#hero"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Malenadu Malgudi Cafe Home"
        >
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#C2593F] bg-white shadow-sm group-hover:scale-105 transition-transform">
            <img
              src="/images/logo.jpg"
              alt="Malenadu Malgudi Cafe Official Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="leading-tight text-left">
            <span className="block font-serif-display text-xl sm:text-2xl font-bold text-[#0F3D2E] tracking-wide">
              MALENADU MALGUDI
            </span>
            <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C2593F] font-semibold">
              — AMRUTHA CHAHA • KARNATAKA —
            </span>
          </div>
        </a>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenMenu}
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#0F3D2E]/25 text-[#0F3D2E] hover:bg-[#EFE8D8] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Coffee className="w-3.5 h-3.5" />
            <span>Menu</span>
          </button>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#0F3D2E]/25 text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>

          <button
            type="button"
            onClick={onOpenFranchise}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C2593F] text-[#C2593F] hover:bg-[#C2593F] hover:text-white font-semibold text-xs sm:text-sm transition-all cursor-pointer"
          >
            Franchise Enquiry
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#0F3D2E] hover:bg-[#EFE8D8] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF6EE] border-t border-[#E5DEC9] px-4 py-4 shadow-xl">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            <a
              href="#hero"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#2C1810] hover:bg-[#EFE8D8]"
            >
              Home
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenMenu();
              }}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#2C1810] hover:bg-[#EFE8D8] text-left cursor-pointer"
            >
              View Menu
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenFranchise();
              }}
              className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#C2593F] hover:bg-[#EFE8D8] text-left cursor-pointer"
            >
              Franchise Enquiry
            </button>
            <a
              href="#space-collage"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#2C1810] hover:bg-[#EFE8D8]"
            >
              Our Space
            </a>
            <a
              href="#events"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#C2593F] hover:bg-[#EFE8D8]"
            >
              Kichchu 2027 Event
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#2C1810] hover:bg-[#EFE8D8]"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F3D2E] hover:bg-[#EFE8D8] text-left cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              Admin Login
            </button>
            <div className="pt-2 mt-2 border-t border-[#E5DEC9] flex flex-col gap-2">
              <a
                href={getWhatsAppUrl('Hi Malenadu Malgudi Cafe, I would like to enquire about franchise / orders.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-[#072112] font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                CHAT / ORDER ON WHATSAPP
              </a>
              <p className="text-center text-xs text-[#6B5444]">
                {CAFE_INFO.hours.weekdays} • {CAFE_INFO.hours.sunday}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
