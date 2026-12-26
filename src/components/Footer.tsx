import React from 'react';
import { MessageCircle, Lock, ArrowRight, Leaf, Coffee, Clock } from 'lucide-react';
import { CAFE_INFO, getWhatsAppUrl } from '../data/cafeData';

interface FooterProps {
  onOpenAdmin: () => void;
  onSelectCategory: (categoryId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin, onSelectCategory }) => {
  const jumpToMenu = (categoryId: string) => {
    onSelectCategory(categoryId);
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-[#2C1810] pt-8 pb-28 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-[#ECE5D8]">
          {/* Column 1: Menu Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-[#4A5A52] pb-2 border-b border-[#ECE5D8]">
              Menu
            </h3>
            <ul className="space-y-2 text-sm text-[#2C1810]">
              {[
                { label: 'Specialty Tea', id: 'specialty-tea' },
                { label: 'Traditional Coffee', id: 'traditional-coffee' },
                { label: 'Flavoured & Herbal Tea', id: 'flavoured-tea' },
                { label: 'Sandwiches', id: 'sandwiches' },
                { label: 'Burgers & Fries', id: 'burgers' },
                { label: 'Vegetarian Snacks', id: 'vegetarian-snacks' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => jumpToMenu(item.id)}
                    className="hover:text-[#C2593F] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#ECE5D8]">
              <button
                type="button"
                onClick={() => jumpToMenu('all')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2593F] hover:text-[#0F3D2E] cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
                <span>All Menu Items</span>
              </button>
            </div>
          </div>

          {/* Column 2: Visit & Customer Care */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-[#4A5A52] pb-2 border-b border-[#ECE5D8]">
              Visit &amp; Hours
            </h3>
            <ul className="space-y-2 text-sm text-[#C2593F]">
              <li>
                <a href="#space-collage" className="hover:underline">
                  Our Café Space
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:underline">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href={CAFE_INFO.mapsQueryUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Get Directions (Durgigudi)
                </a>
              </li>
              <li>
                <a href={CAFE_INFO.phoneHref} className="hover:underline">
                  Call {CAFE_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:underline">
                  Contact us
                </a>
              </li>
            </ul>
            <p className="text-xs text-[#6B5444] pt-2">
              {CAFE_INFO.hours.weekdays} • {CAFE_INFO.hours.sunday}
            </p>
          </div>

          {/* Column 3: Café Promises & Quick Connect */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-[#4A5A52] pb-2 border-b border-[#ECE5D8]">
              Our Promise &amp; Connect
            </h3>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#C2593F]/60 text-[#C2593F] text-xs font-semibold">
                <Leaf className="w-3.5 h-3.5" />
                100% Pure Veg
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#0F3D2E]/50 text-[#0F3D2E] text-xs font-semibold">
                <Coffee className="w-3.5 h-3.5" />
                Brewed Fresh
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#C2593F]/60 text-[#C2593F] text-xs font-semibold">
                <Clock className="w-3.5 h-3.5" />
                6:30 AM – 9 PM
              </span>
            </div>

            <div className="pt-2">
              <a
                href={getWhatsAppUrl('Namaskara Malenadu Malgudi Cafe!')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EC45D] text-[#072112] font-bold text-xs shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                CHAT / ORDER ON WHATSAPP
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B5444]">
          <p>© {new Date().getFullYear()} {CAFE_INFO.name} ({CAFE_INFO.alternateName}). All rights reserved.</p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1 text-[#0F3D2E] hover:text-[#C2593F] font-semibold cursor-pointer"
          >
            <Lock className="w-3 h-3" />
            Admin Login
          </button>
        </div>
      </div>
    </footer>
  );
};
