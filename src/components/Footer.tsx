import React from 'react';
import { MessageCircle, MapPin, Phone, Lock } from 'lucide-react';
import { CAFE_INFO, getWhatsAppUrl } from '../data/cafeData';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  return (
    <footer className="bg-[#0A1F14] text-[#FBF7EE] pt-14 pb-24 sm:pb-12 border-t border-[#C89B3C]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Malenadu Malgudi Cafe Logo"
                className="w-12 h-12 rounded-full border border-[#C89B3C] object-cover bg-[#FBF7EE]"
              />
              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#FBF7EE]">
                  {CAFE_INFO.name}
                </h3>
                <p className="text-xs text-[#DFB963]">{CAFE_INFO.alternateName}</p>
              </div>
            </div>
            <p className="text-sm text-[#FBF7EE]/75 leading-relaxed max-w-md">
              Serving authentic Malnad chai, traditional Karnataka filter coffee, and 100% vegetarian snacks in Durgigudi, Shivamogga since 2021.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h4 className="font-semibold text-[#DFB963] uppercase tracking-wider text-xs">
              Quick Links
            </h4>
            <ul className="space-y-2 text-[#FBF7EE]/80">
              <li><a href="#daily-counter" className="hover:text-[#DFB963]">Live Chai Counter</a></li>
              <li><a href="#menu" className="hover:text-[#DFB963]">Full Veg Menu</a></li>
              <li><a href="#gallery" className="hover:text-[#DFB963]">Our Space &amp; Gallery</a></li>
              <li><a href="#contact" className="hover:text-[#DFB963]">Location &amp; Hours</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <h4 className="font-semibold text-[#DFB963] uppercase tracking-wider text-xs">
              Contact &amp; Hours
            </h4>
            <p className="flex items-start gap-2 text-[#FBF7EE]/80">
              <MapPin className="w-4 h-4 text-[#DFB963] shrink-0 mt-0.5" />
              <span>{CAFE_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2 text-[#FBF7EE]/80">
              <Phone className="w-4 h-4 text-[#DFB963] shrink-0" />
              <a href={CAFE_INFO.phoneHref} className="hover:text-[#DFB963]">
                {CAFE_INFO.phoneDisplay}
              </a>
            </p>
            <p className="text-xs text-[#FBF7EE]/70">
              {CAFE_INFO.hours.weekdays} • {CAFE_INFO.hours.sunday}
            </p>
            <a
              href={getWhatsAppUrl('Hi Malenadu Malgudi Cafe!')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] text-[#072112] font-bold text-xs"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FBF7EE]/55">
          <p>© {new Date().getFullYear()} {CAFE_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Durgigudi, Shivamogga, Karnataka • 100% Vegetarian Café</span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 text-[#DFB963]/80 hover:text-[#DFB963] font-medium cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              Admin Login
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
