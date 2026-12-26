import React from 'react';
import { X, MessageCircle, Star, Leaf, Coffee } from 'lucide-react';
import { MenuCategory, getWhatsAppUrl } from '../data/cafeData';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  menu: MenuCategory[];
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export const MenuModal: React.FC<MenuModalProps> = ({
  isOpen,
  onClose,
  menu,
  activeCategoryId,
  onSelectCategory,
}) => {
  if (!isOpen) return null;

  const visibleCategories =
    activeCategoryId === 'all'
      ? menu
      : menu.filter((cat) => cat.id === activeCategoryId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Full Café Menu"
    >
      <div className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF6EE] text-[#2C1810] shadow-2xl p-5 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="sticky top-0 float-right z-20 p-2.5 rounded-full bg-[#0F3D2E] text-white hover:bg-[#175742] shadow-md cursor-pointer"
          aria-label="Close Menu"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="max-w-2xl space-y-2.5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0F3D2E] text-[#F5C542] text-xs font-semibold uppercase tracking-widest">
            <Coffee className="w-3.5 h-3.5" />
            100% Pure Vegetarian Menu
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0F3D2E]">
            Malenadu Malgudi Cafe Menu
          </h2>
          <p className="text-xs sm:text-sm text-[#5C3A21]">
            Indicative prices, subject to confirmation at the outlet.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeCategoryId === 'all'
                ? 'bg-[#0F3D2E] text-white shadow'
                : 'bg-white text-[#2C1810] border border-[#E2D5BC]'
            }`}
          >
            All Categories
          </button>
          {menu.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategoryId === cat.id
                  ? 'bg-[#0F3D2E] text-white shadow'
                  : 'bg-white text-[#2C1810] border border-[#E2D5BC]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categories & Items */}
        <div className="mt-8 space-y-8">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl bg-white border border-[#E6DEC8] p-5 sm:p-6 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFE8D8]">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif-display text-2xl font-bold text-[#0F3D2E]">
                    {category.title}
                  </h3>
                  {category.kannadaTitle && (
                    <span className="font-kannada text-xs px-2.5 py-0.5 rounded-full bg-[#D8EAE0] text-[#0F3D2E]">
                      {category.kannadaTitle}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3DFD7] text-[#C2593F] text-xs font-semibold">
                  <Leaf className="w-3 h-3 text-[#0F3D2E]" />
                  {category.badge}
                </span>
              </div>

              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl overflow-hidden border border-[#E8DEC8] bg-[#FAF6EE]/60 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-[#EFE8D8]">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        {item.tag && (
                          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0F3D2E]/90 text-[#F5C542] text-[10px] font-semibold">
                            <Star className="w-2.5 h-2.5 fill-[#F5C542]" />
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <div className="p-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-semibold text-sm text-[#0F3D2E]">{item.name}</h4>
                            {item.kannadaName && (
                              <p className="font-kannada text-[11px] text-[#7A5C43]">
                                {item.kannadaName}
                              </p>
                            )}
                          </div>
                          <span className="font-serif-display text-xl font-bold text-[#C2593F]">
                            ₹{item.price}
                          </span>
                        </div>
                        <p className="text-xs text-[#5C3A21] mt-1.5">{item.description}</p>
                      </div>
                    </div>

                    <div className="px-3.5 pb-3 pt-2 border-t border-[#EAE2D0] flex items-center justify-between">
                      <span className="text-[10px] text-[#7A5C43]">100% Veg</span>
                      <a
                        href={getWhatsAppUrl(
                          `Hi Malenadu Malgudi Cafe! I'd like to enquire / order ${item.name} (₹${item.price}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F3D2E] hover:text-[#25D366]"
                      >
                        <MessageCircle className="w-3 h-3" />
                        Order on WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[#EFE8D8] flex justify-end">
                <a
                  href={getWhatsAppUrl(
                    `Namaskara Malenadu Malgudi Cafe! I would like to enquire about ${category.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] text-[#072112] font-bold text-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  Enquire {category.title} on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
