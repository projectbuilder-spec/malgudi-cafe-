import React, { useEffect, useState } from 'react';
import { MessageCircle, Coffee, MapPin, Briefcase } from 'lucide-react';
import { getLiveCafeCounterStats, getWhatsAppUrl } from '../data/cafeData';
import { GoldLiveCounterPill } from './DailyChaiCounter';

interface HeroSectionProps {
  dailyCups: number;
  onOpenCounterPopup: () => void;
  onOpenFranchise: () => void;
  onOpenMenu: () => void;
}

const HERO_SLIDES = [
  {
    line1: "Karnataka's Leading",
    line2: 'Tea Franchise',
  },
  {
    line1: 'Brewing timeless Karnataka',
    line2: 'tea traditions daily.',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  dailyCups,
  onOpenCounterPopup,
  onOpenFranchise,
  onOpenMenu,
}) => {
  const [liveStats, setLiveStats] = useState(() => getLiveCafeCounterStats(dailyCups));
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setLiveStats(getLiveCafeCounterStats(dailyCups));
    const timer = window.setInterval(() => {
      setLiveStats(getLiveCafeCounterStats(dailyCups));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [dailyCups]);

  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3600);
    return () => window.clearInterval(slideTimer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex flex-col justify-between pt-12 pb-0 overflow-hidden bg-[#0F3D2E]"
    >
      {/* 4th Uploaded Image: Lush Terraced Tea Plantation */}
      <div className="absolute inset-0">
        <img
          src="/images/tea-plantation-hero.jpg"
          alt="Lush green terraced tea plantation hills of Karnataka"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#081F17]/60 via-[#0C2B20]/45 to-[#081F17]/80" />
      </div>

      {/* Centered Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col items-center justify-center text-center py-12 sm:py-16 space-y-6">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 border border-white/30 text-[#FAF6EE] text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
          <MapPin className="w-3.5 h-3.5 text-[#F5C542]" />
          We Spread All Over Karnataka • Flagship: Shivamogga
        </span>

        {/* Sliding Headline: "Karnataka's Leading Tea Franchise" <-> 6-word tea tradition */}
        <div className="relative w-full min-h-[120px] sm:min-h-[155px] flex items-center justify-center overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === slideIndex;
            return (
              <h1
                key={slide.line1}
                aria-hidden={!active}
                className={`absolute inset-x-0 font-serif-display text-4xl sm:text-6xl lg:text-7xl italic font-light text-white leading-[1.08] tracking-tight drop-shadow-lg transition-all duration-700 ease-in-out ${
                  active
                    ? 'opacity-100 translate-x-0'
                    : idx < slideIndex
                    ? 'opacity-0 -translate-x-10 pointer-events-none'
                    : 'opacity-0 translate-x-10 pointer-events-none'
                }`}
              >
                {slide.line1}
                <span className="block mt-1 font-normal">{slide.line2}</span>
              </h1>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-3">
          <span className="w-0.5 h-9 bg-white/85" aria-hidden="true" />
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-white font-semibold italic text-left">
            - MALENADU MALGUDI
            <span className="block">AMRUTHA CHAHA</span>
          </p>
        </div>

        {/* Hero CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={getWhatsAppUrl(
              'Namaskara Malenadu Malgudi Cafe! I would like to enquire about franchise / orders.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="relative whatsapp-pulse inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EC45D] text-[#072112] font-bold text-sm shadow-xl shadow-[#25D366]/30 hover:scale-[1.02] transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-current shrink-0" />
            <span>CHAT / ORDER ON WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={onOpenFranchise}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C2593F] hover:bg-[#A94932] text-white font-semibold text-sm shadow-lg transition-all cursor-pointer"
          >
            <Briefcase className="w-4 h-4" />
            <span>Franchise Enquiry</span>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/75 text-white font-medium text-sm backdrop-blur-sm transition-all cursor-pointer"
          >
            <Coffee className="w-4 h-4 text-[#F5C542]" />
            <span>View Menu</span>
          </button>

          <a
            href="#space-collage"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-white/70 hover:bg-white/15 text-white font-medium text-sm backdrop-blur-sm transition-all"
          >
            Explore
          </a>
        </div>
      </div>

      {/* Bottom Organic Wave + Overlapping Dark-Gold Counter Pill */}
      <div className="relative z-10 w-full mt-4">
        <div className="max-w-lg mx-auto px-4 relative z-20 -mb-10 sm:-mb-12">
          <button
            type="button"
            onClick={onOpenCounterPopup}
            className="w-full text-left cursor-pointer hover:scale-[1.01] transition-transform"
            aria-label="Open Live Chai Counter Pop-up"
          >
            <GoldLiveCounterPill
              cumulativeTotal={liveStats.cumulativeTotalCups}
              cupsPerMinute={liveStats.cupsPerMinute}
              isOpen={liveStats.isOpen}
              compact
            />
          </button>
        </div>

        <svg
          viewBox="0 0 1440 110"
          className="w-full h-16 sm:h-24 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,45 C320,115 620,0 960,55 C1200,95 1350,40 1440,30 L1440,110 L0,110 Z"
            fill="#FAF6EE"
          />
        </svg>
      </div>
    </section>
  );
};
