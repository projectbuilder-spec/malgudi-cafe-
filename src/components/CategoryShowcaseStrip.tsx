import React from 'react';

interface CategoryShowcaseStripProps {
  onOpenCategoryInMenu: (categoryId: string) => void;
  onOpenFranchise: () => void;
}

const FEATURED_CARDS = [
  {
    title: 'Malgudi Tea',
    categoryId: 'specialty-tea',
    image: '/images/menu/malgudi-tea.jpg',
  },
  {
    title: 'Filter Coffee',
    categoryId: 'traditional-coffee',
    image: '/images/menu/filter-coffee.jpg',
  },
  {
    title: 'Pan Tea',
    categoryId: 'flavoured-tea',
    image: '/images/menu/pan-tea.png',
  },
  {
    title: 'Rose Tea',
    categoryId: 'flavoured-tea',
    image: '/images/menu/rose-tea.jpg',
  },
  {
    title: 'Blue Tea',
    categoryId: 'flavoured-tea',
    image: '/images/menu/blue-tea.png',
  },
  {
    title: 'Paneer Sandwich',
    categoryId: 'sandwiches',
    image: '/images/menu/paneer-sandwich.jpg',
  },
  {
    title: 'Peri-Peri Fries',
    categoryId: 'fries',
    image: '/images/menu/peri-peri-fries.png',
  },
];

export const CategoryShowcaseStrip: React.FC<CategoryShowcaseStripProps> = ({
  onOpenCategoryInMenu,
  onOpenFranchise,
}) => {
  return (
    <section className="py-14 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5 sm:gap-4">
          {FEATURED_CARDS.map((card) => (
            <div
              key={card.title}
              className="group relative rounded-2xl overflow-hidden aspect-[3/5] bg-[#0F3D2E] shadow-md"
            >
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute inset-x-3 bottom-4 space-y-2.5 text-left">
                <h3 className="text-lg font-semibold text-white leading-tight drop-shadow">
                  {card.title}
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenCategoryInMenu(card.categoryId)}
                  className="px-4 py-1.5 rounded-full border border-[#F5C542]/80 text-[#F5C542] hover:bg-[#F5C542] hover:text-[#1A120B] text-xs font-semibold transition-colors cursor-pointer"
                >
                  View All
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Dark Franchise Banner */}
        <div className="mt-14 relative rounded-3xl overflow-hidden min-h-[280px] sm:min-h-[340px] flex items-center bg-[#0F3D2E] shadow-xl">
          <img
            src="/images/hero-chai.jpg"
            alt="Brewing fresh Malnad tea at Malenadu Malgudi Franchise"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09241B]/95 via-[#09241B]/70 to-transparent" />
          <div className="relative z-10 p-8 sm:p-14 max-w-xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F5C542]">
              Check
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-white">
              Our Franchise Model
            </h2>
            <p className="text-sm text-white/80">
              We spread all over Karnataka—bringing authentic Malnad chai, filter kaapi, and high-margin café snacks to every town.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenFranchise}
                className="inline-flex items-center px-6 py-2.5 rounded-full border border-[#F5C542] text-[#F5C542] hover:bg-[#F5C542] hover:text-[#1A120B] text-sm font-semibold transition-colors cursor-pointer"
              >
                Franchise Enquiry
              </button>
              <button
                type="button"
                onClick={() => onOpenCategoryInMenu('all')}
                className="inline-flex items-center px-6 py-2.5 rounded-full border border-white/50 text-white hover:bg-white/15 text-sm font-medium transition-colors cursor-pointer"
              >
                View Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
