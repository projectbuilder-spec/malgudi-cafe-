import React, { useEffect, useState } from 'react';
import { MessageCircle, MapPin, Coffee, Leaf } from 'lucide-react';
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
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 pb-0 overflow-hidden bg-[#0A1F14]"
    >
      {/* Full-Screen Misty Malnad Hills Photography */}
      <div className="absolute inset-0">
        <img
          src="/images/malnad-hills.jpg"
          alt="Lush green misty Malnad hills of Western Ghats near Shivamogga"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#081A10]/70 via-[#0C2617]/55 to-[#081A10]/85" />
      </div>

      {/* Centered Editorial Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col items-center justify-center text-center py-10 sm:py-16 space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0F2E1E]/85 border border-[#C89B3C]/50 text-[#DFB963] text-xs font-semibold tracking-wide uppercase backdrop-blur-sm">
            <MapPin className="w-3.5 h-3.5" />
            Durgigudi, Shivamogga
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/45 border border-white/25 text-[#FBF7EE] text-xs font-medium backdrop-blur-sm">
            <Leaf className="w-3.5 h-3.5 text-[#5EE088]" />
            100% Pure Vegetarian Café
          </span>
        </div>

        <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-bold text-[#FBF7EE] leading-[1.08] tracking-tight drop-shadow-lg">
          Every Cup Has a Story.{' '}
          <span className="block sm:inline text-[#DFB963] italic font-semibold">
            Every Sip Feels Like Malnad.
          </span>
        </h1>

        <p className="text-sm sm:text-base uppercase tracking-[0.25em] text-[#FBF7EE]/90 font-semibold">
          — Malenadu Malgudi Cafe • Malgudi Amrutha Chaha —
        </p>

        <p className="text-base sm:text-lg text-[#FBF7EE]/90 max-w-2xl leading-relaxed">
          Experience the authentic taste of Malnad with refreshing chai, traditional coffee and delicious vegetarian snacks.
        </p>

        {/* Immediate Priority WhatsApp CTA + Explore Menu */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
          <a
            href={getWhatsAppUrl(
              'Namaskara Malenadu Malgudi Cafe! I would like to chat / place an order.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="relative whatsapp-pulse w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#1EC45D] text-[#072112] font-bold text-sm sm:text-base shadow-xl shadow-[#25D366]/30 hover:scale-[1.02] transition-all"
          >
            <MessageCircle className="w-5 h-5 fill-current shrink-0" />
            <span>CHAT / ORDER ON WHATSAPP</span>
          </a>

          <a
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-black/40 hover:bg-black/60 border border-[#FBF7EE]/65 text-[#FBF7EE] font-semibold text-sm sm:text-base backdrop-blur-sm transition-all"
          >
            <Coffee className="w-4 h-4 text-[#DFB963]" />
            <span>Explore Our Menu</span>
          </a>
        </div>
      </div>

      {/* Bottom Curved Wave + Overlapping Dark-Gold Live Counter Pill */}
      <div className="relative z-10 w-full mt-4">
        <div className="max-w-xl mx-auto px-4 relative z-20 -mb-10 sm:-mb-12">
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

        {/* Smooth Organic Wave Transition into #0F2E1E */}
        <svg
          viewBox="0 0 1440 110"
          className="w-full h-16 sm:h-24 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,45 C320,115 620,0 960,55 C1200,95 1350,40 1440,30 L1440,110 L0,110 Z"
            fill="#0F2E1E"
          />
        </svg>
      </div>
    </section>
  );
};
