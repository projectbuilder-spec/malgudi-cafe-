import React, { useState } from 'react';
import { Camera, X, ZoomIn } from 'lucide-react';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
  badge: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'space-interior',
    src: '/images/space-1.jpg',
    title: 'Warm Café Seating & Wall Art',
    category: 'Our Space',
    badge: 'Our Space',
    alt: 'Inside Malenadu Malgudi Cafe in Durgigudi, Shivamogga showing warm hanging lights, wall mural, and guests enjoying chai',
  },
  {
    id: 'space-celebration',
    src: '/images/space-2.jpg',
    title: 'Celebrations & Gatherings',
    category: 'Our Space',
    badge: 'Our Space',
    alt: 'Birthday celebration setup inside Malenadu Malgudi Cafe with warm lights and seating',
  },
  {
    id: 'space-friends-chai',
    src: '/images/space-3.jpg',
    title: 'Friends & Chai Moments',
    category: 'Our Space',
    badge: 'Our Space',
    alt: 'Friends sharing multiple cups of Malgudi Tea on a wooden table at Malenadu Malgudi Cafe',
  },
  {
    id: 'space-malgudi-cup',
    src: '/images/space-4.jpg',
    title: 'Malgudi Amrutha Chaha Cup',
    category: 'Our Space',
    badge: 'Our Space',
    alt: 'Freshly poured hot Malgudi Amrutha Chaha in the signature Kannada-printed café cup',
  },
  {
    id: 'menu-chai-card',
    src: '/images/menu-chai.jpg',
    title: 'Chaha-Galu, Herbal & Flavor Magic Menu',
    category: 'Official Menu Cards',
    badge: 'Official Menu',
    alt: 'Official Malenadu Malgudi Cafe Kannada and English menu card for Chaha-Galu, Herbal Tea, and Flavor-Magic',
  },
  {
    id: 'menu-coffee-card',
    src: '/images/menu-coffee-snacks.jpg',
    title: 'Kaapi-Galu, Milk-Way & Snacks Corner',
    category: 'Official Menu Cards',
    badge: 'Official Menu',
    alt: 'Official Malenadu Malgudi Cafe Kannada and English menu card for Kaapi-Galu, Milk-Way, and Snacks Corner',
  },
  {
    id: 'menu-juices-card',
    src: '/images/menu-juices-shakes.jpg',
    title: 'Juice-Hub, Chill-Mock & Lassi Shake Hub',
    category: 'Official Menu Cards',
    badge: 'Official Menu',
    alt: 'Official Malenadu Malgudi Cafe Kannada and English menu card for Juice-Hub, Chill-Mock, and Lassi & Shake Hub',
  },
  {
    id: 'brand-logo',
    src: '/images/logo.jpg',
    title: 'Malenadu Malgudi Cafe Emblem',
    category: 'Brand Emblem',
    badge: 'Official Logo',
    alt: 'Malenadu Malgudi Cafe official emblem featuring elephant teapot and coffee beans',
  },
];

const CATEGORIES = ['All', 'Our Space', 'Official Menu Cards', 'Brand Emblem'];

export const GallerySection: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered =
    selectedCat === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCat);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#0F2E1E] text-[#FBF7EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#18442D] border border-[#C89B3C]/40 text-[#DFB963] text-xs font-semibold uppercase tracking-widest">
              <Camera className="w-3.5 h-3.5" />
              Our Space &amp; Café Gallery
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#FBF7EE]">
              Step Inside <span className="text-[#DFB963] italic">Malenadu Malgudi</span>
            </h2>
            <p className="text-sm sm:text-base text-[#FBF7EE]/75">
              Real glimpses of our café space in Durgigudi, Shivamogga, signature cups, and official Kannada-English menu cards.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#C89B3C] text-[#1D1109]'
                    : 'bg-[#18442D] text-[#FBF7EE]/85 hover:bg-[#1E5438]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group text-left rounded-3xl overflow-hidden bg-[#163F29] border border-[#C89B3C]/30 hover:border-[#C89B3C] transition-all shadow-lg cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0A1F14]">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0F2E1E]/90 text-[#FBF7EE] text-xs font-semibold border border-[#C89B3C]/50">
                    <ZoomIn className="w-3.5 h-3.5 text-[#DFB963]" />
                    View Full Size
                  </span>
                </div>
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0A1F14]/85 border border-[#C89B3C]/40 text-[#DFB963] text-[10px] font-semibold uppercase tracking-wider">
                  {item.badge}
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs text-[#DFB963] font-medium">{item.category}</p>
                <h3 className="font-serif-display text-xl font-bold text-[#FBF7EE] mt-0.5">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0F2E1E] border border-[#C89B3C]/50 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white cursor-pointer"
              aria-label="Close image preview"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              className="w-full max-h-[75vh] object-contain bg-[#0A1F14]"
            />
            <div className="p-4 sm:p-5 flex items-center justify-between gap-4 border-t border-[#C89B3C]/25">
              <div>
                <p className="text-xs text-[#DFB963] font-semibold">{lightboxItem.badge}</p>
                <h4 className="font-serif-display text-xl font-bold text-[#FBF7EE]">
                  {lightboxItem.title}
                </h4>
              </div>
              <span className="text-xs text-[#FBF7EE]/65">{lightboxItem.category}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
