import React, { useEffect, useState } from 'react';
import { MessageCircle, Coffee, MapPin } from 'lucide-react';
import { getLiveCafeCounterStats, getWhatsAppUrl } from '../data/cafeData';
import { GoldLiveCounterPill } from './DailyChaiCounter';

interface HeroSectionProps {
  dailyCups: number;
  onOpenCounterPopup: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ dailyCups, onOpenCounterPopup }) => {
  const [liveStats, setLiveStats] = useState(() => getLiveCafeCounterStats(dailyCups));

  useEffect(() => {
    setLiveStats(getLiveCafeCounterStats(dailyCups));
    const timer = window.setInterval(() => {
      setLiveStats(getLiveCafeCounterStats(dailyCups));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [dailyCups]);

  return (
    <section
      id="hero"
      className="relative min-h-[86vh] flex flex-col justify-between pt-14 pb-0 overflow-hidden bg-[#0F3D2E]"
    >
      {/* Full-Screen Misty Malnad Hills */}
      <div className="absolute inset-0">
        <img
          src="/images/malnad-hills.jpg"
          alt="Lush green misty Malnad hills of Western Ghats near Shivamogga"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A291F]/65 via-[#0F3D2E]/50 to-[#0A291F]/80" />
      </div>

      {/* Centered Editorial Hero Copy */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col items-center justify-center text-center py-14 sm:py-20 space-y-6">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/15 border border-white/30 text-[#FAF6EE] text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
          <MapPin className="w-3.5 h-3.5 text-[#F5C542]" />
          Durgigudi, Shivamogga • 100% Vegetarian
        </span>

        <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-light text-white leading-[1.1] tracking-tight drop-shadow-lg">
          Every Cup Has a Story.{' '}
          <span className="block italic font-semibold text-[#FDE68A] mt-1">
            Every Sip Feels Like Malnad.
          </span>
        </h1>

        <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-white/90 font-semibold">
          — MALENADU MALGUDI CAFE • SINCE 2021 —
        </p>

        {/* Priority WhatsApp + Explore Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
          <a
            href={getWhatsAppUrl(
              'Namaskara Malenadu Malgudi Cafe! I would like to chat / place an order.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="relative whatsapp-pulse w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EC45D] text-[#072112] font-bold text-sm sm:text-base shadow-xl shadow-[#25D366]/30 hover:scale-[1.02] transition-all"
          >
            <MessageCircle className="w-5 h-5 fill-current shrink-0" />
            <span>CHAT / ORDER ON WHATSAPP</span>
          </a>

          <a
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/25 border border-white/70 text-white font-medium text-sm sm:text-base backdrop-blur-sm transition-all"
          >
            <Coffee className="w-4 h-4" />
            <span>Explore</span>
          </a>
        </div>
      </div>

      {/* Bottom White Organic Wave + Overlapping Dark-Gold Counter Pill */}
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
