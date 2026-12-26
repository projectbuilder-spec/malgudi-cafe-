import React from 'react';
import { Sparkles } from 'lucide-react';

export const SpaceCollageSection: React.FC = () => {
  return (
    <section id="space-collage" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C2593F]">
              <Sparkles className="w-3.5 h-3.5" />
              Our Space • Durgigudi, Shivamogga
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0F3D2E] mt-1">
              Real Moments at Malenadu Malgudi Cafe
            </h2>
          </div>
          <a
            href="#gallery"
            className="text-sm font-semibold text-[#0F3D2E] hover:text-[#C2593F] underline underline-offset-4"
          >
            View Full Gallery →
          </a>
        </div>

        {/* Asymmetric Reference-Style Photo Collage */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4 items-stretch">
          <div className="col-span-1 md:col-span-3 flex flex-col gap-3 sm:gap-4">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-[#E8E2D5] aspect-[4/3]">
              <img
                src="/images/space-3.jpg"
                alt="Friends sharing cups of Malgudi Tea at our café"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-sm border border-[#E8E2D5] aspect-[4/3]">
              <img
                src="/images/space-2.jpg"
                alt="Birthday celebration setup inside Malenadu Malgudi Cafe"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="col-span-1 md:col-span-4 rounded-2xl overflow-hidden shadow-md border border-[#E8E2D5] min-h-[240px]">
            <img
              src="/images/space-1.jpg"
              alt="Inside Malenadu Malgudi Cafe showing warm lights, mural, and seating"
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="col-span-1 md:col-span-3 rounded-2xl overflow-hidden shadow-md border border-[#E8E2D5] min-h-[240px]">
            <img
              src="/images/space-4.jpg"
              alt="Hot Malgudi Amrutha Chaha served in signature Kannada-printed cup"
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="col-span-1 md:col-span-2 flex flex-col gap-3 sm:gap-4">
            <div className="rounded-2xl overflow-hidden shadow-sm border border-[#E8E2D5] aspect-square bg-[#FAF6EE]">
              <img
                src="/images/logo.jpg"
                alt="Malenadu Malgudi Cafe emblem"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-sm border border-[#E8E2D5] flex-1 min-h-[110px]">
              <img
                src="/images/menu/tulasi-tea.jpg"
                alt="Freshly brewed Tulasi herbal tea"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
