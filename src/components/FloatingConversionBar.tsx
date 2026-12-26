import React from 'react';
import { MessageCircle, Phone, Navigation, Coffee } from 'lucide-react';
import { CAFE_INFO, getWhatsAppUrl } from '../data/cafeData';

export const FloatingConversionBar: React.FC = () => {
  return (
    <>
      {/* Priority Floating WhatsApp Button (Bottom-Left Desktop, clear of centered counter pill) */}
      <a
        href={getWhatsAppUrl('Namaskara Malenadu Malgudi Cafe! I would like to chat / order.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat or Order on WhatsApp"
        className="hidden sm:inline-flex fixed bottom-5 left-5 z-40 items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1EC45D] text-[#072112] font-bold text-xs sm:text-sm shadow-2xl shadow-[#25D366]/35 hover:scale-105 transition-all whatsapp-pulse"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Sticky Bottom Contact Bar */}
      <nav
        aria-label="Quick Contact Actions"
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0F3D2E]/95 backdrop-blur-md border-t border-[#C89B3C]/40 px-2 py-2 grid grid-cols-4 gap-1 shadow-2xl"
      >
        <a
          href={getWhatsAppUrl('Namaskara Malenadu Malgudi Cafe! I would like to chat / order.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl bg-[#25D366] text-[#072112] font-bold text-[11px]"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span>WhatsApp</span>
        </a>

        <a
          href={CAFE_INFO.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[#FAF6EE] hover:bg-white/10 font-medium text-[11px]"
        >
          <Phone className="w-4 h-4 text-[#F5C542]" />
          <span>Call Now</span>
        </a>

        <a
          href={CAFE_INFO.mapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[#FAF6EE] hover:bg-white/10 font-medium text-[11px]"
        >
          <Navigation className="w-4 h-4 text-[#F5C542]" />
          <span>Directions</span>
        </a>

        <a
          href="#menu"
          className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[#FAF6EE] hover:bg-white/10 font-medium text-[11px]"
        >
          <Coffee className="w-4 h-4 text-[#F5C542]" />
          <span>Menu</span>
        </a>
      </nav>
    </>
  );
};
