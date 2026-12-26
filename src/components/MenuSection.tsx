import React from 'react';
import { MessageCircle, Star, Leaf, Coffee } from 'lucide-react';
import { MenuCategory, getWhatsAppUrl } from '../data/cafeData';

interface MenuSectionProps {
  menu: MenuCategory[];
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  menu,
  activeCategoryId,
  onSelectCategory,
}) => {
  const visibleCategories =
    activeCategoryId === 'all'
      ? menu
      : menu.filter((cat) => cat.id === activeCategoryId);

  return (
    <section id="menu" className="py-16 sm:py-24 bg-[#FAF6EE] text-[#2C1810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F3D2E] text-[#F5C542] text-xs font-semibold uppercase tracking-widest">
            <Coffee className="w-3.5 h-3.5" />
            100% Pure Vegetarian Menu
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#0F3D2E]">
            Crafted for Every Chai &amp; Kaapi Lover
          </h2>
          <p className="text-sm sm:text-base text-[#5C3A21]">
            From ₹12 Malgudi Tea and traditional Karnataka Filter Coffee to flavour-infused brews, grilled paneer sandwiches, burgers &amp; crispy snacks.{' '}
            <span className="font-medium text-[#2C1810]">
              Indicative prices, subject to confirmation at the café.
            </span>
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeCategoryId === 'all'
                ? 'bg-[#0F3D2E] text-white shadow-md'
                : 'bg-white text-[#2C1810] hover:bg-[#EFE8D8] border border-[#E2D5BC]'
            }`}
          >
            All Categories
          </button>
          {menu.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategoryId === cat.id
                  ? 'bg-[#0F3D2E] text-white shadow-md'
                  : 'bg-white text-[#2C1810] hover:bg-[#EFE8D8] border border-[#E2D5BC]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="mt-10 space-y-12">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-3xl bg-white border border-[#E6DEC8] p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#EFE8D8]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0F3D2E]">
                      {category.title}
                    </h3>
                    {category.kannadaTitle && (
                      <span className="font-kannada text-xs sm:text-sm font-medium px-2.5 py-0.5 rounded-full bg-[#D8EAE0] text-[#0F3D2E]">
                        {category.kannadaTitle}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[#5C3A21] mt-1">
                    {category.subtitle}
                  </p>
                </div>

                <span className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3DFD7] text-[#C2593F] text-xs font-semibold">
                  <Leaf className="w-3.5 h-3.5 text-[#0F3D2E]" />
                  {category.badge}
                </span>
              </div>

              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className={`group rounded-2xl overflow-hidden border transition-all flex flex-col justify-between ${
                      item.popular
                        ? 'bg-[#FAF6EE] border-[#C2593F]/55 shadow-sm'
                        : 'bg-[#FAF6EE]/60 border-[#E8DEC8] hover:border-[#0F3D2E]/40'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#EFE8D8]">
                        <img
                          src={item.image}
                          alt={`${item.name} served at Malenadu Malgudi Cafe`}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {item.tag && (
                          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0F3D2E]/90 text-[#F5C542] text-[10px] font-semibold border border-[#C89B3C]/40">
                            <Star className="w-3 h-3 fill-[#F5C542] text-[#F5C542]" />
                            {item.tag}
                          </span>
                        )}
                      </div>

                      <div className="p-4 sm:p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="font-semibold text-base text-[#0F3D2E] leading-snug">
                              {item.name}
                            </h4>
                            {item.kannadaName && (
                              <p className="font-kannada text-xs text-[#7A5C43] mt-0.5">
                                {item.kannadaName}
                              </p>
                            )}
                          </div>

                          <span className="shrink-0 font-serif-display text-2xl font-bold text-[#C2593F]">
                            ₹{item.price}
                          </span>
                        </div>

                        <p className="text-xs text-[#5C3A21] mt-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-[#EAE2D0] flex items-center justify-between">
                      <span className="text-[11px] text-[#7A5C43] font-medium">100% Vegetarian</span>
                      <a
                        href={getWhatsAppUrl(
                          `Hi Malenadu Malgudi Cafe! I'd like to enquire / order ${item.name} (₹${item.price}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D2E] hover:text-[#25D366] underline underline-offset-2"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Order on WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#EFE8D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#7A5C43]">
                  Want to pre-order {category.title.toLowerCase()} or check today&apos;s availability?
                </p>
                <a
                  href={getWhatsAppUrl(
                    `Namaskara Malenadu Malgudi Cafe! I would like to enquire about ${category.title} from your menu.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EC45D] text-[#072112] font-bold text-xs sm:text-sm shadow-sm hover:shadow transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Enquire {category.title} on WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
