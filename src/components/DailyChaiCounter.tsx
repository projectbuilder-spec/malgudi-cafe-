import React, { useEffect, useState } from 'react';
import { Coffee, MessageCircle, X } from 'lucide-react';
import { CAFE_INFO, getLiveCafeCounterStats, getWhatsAppUrl } from '../data/cafeData';

interface DailyChaiCounterProps {
  dailyCups: number;
  isPopupOpen: boolean;
  onClosePopup: () => void;
  onOpenPopup: () => void;
}

/** Dark-Gold Live Counter Pill */
export const GoldLiveCounterPill: React.FC<{
  cumulativeTotal: number;
  cupsPerMinute: number;
  isOpen: boolean;
  compact?: boolean;
}> = ({ cumulativeTotal, cupsPerMinute, isOpen, compact = false }) => {
  return (
    <div
      className={`w-full rounded-2xl bg-[#0B0F0C] border border-[#C89B3C]/70 shadow-[0_0_35px_rgba(200,155,60,0.22)] ${
        compact ? 'px-4 py-3.5' : 'px-5 sm:px-8 py-5 sm:py-6'
      } flex items-center justify-between gap-4`}
    >
      <div className="flex items-center gap-3.5 sm:gap-5">
        <div className="text-[#F5C542] shrink-0">
          <svg
            viewBox="0 0 36 36"
            className={compact ? 'w-8 h-8' : 'w-10 h-10 sm:w-12 sm:h-12'}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 10h18l-2 15a4 4 0 0 1-4 3H12a4 4 0 0 1-4-3L6 10Z" />
            <path d="M24 13h3.5a3 3 0 0 1 0 6H23.5" />
            <path d="M5 31h20" />
          </svg>
        </div>

        <div className="h-11 w-[1px] bg-[#C89B3C]/35 shrink-0" />

        <div className="text-left">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C568]">
            {isOpen
              ? `TOTAL CUPS SOLD • ~${cupsPerMinute} CUPS EVERY MINUTE`
              : 'TOTAL CUPS SOLD • EVERY MINUTE'}
          </p>
          <div className="flex flex-wrap items-baseline gap-2 mt-0.5">
            <span
              className={`font-serif-display font-bold text-[#F5C542] tabular-nums drop-shadow-[0_0_12px_rgba(245,197,66,0.45)] ${
                compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-5xl lg:text-6xl'
              }`}
            >
              {cumulativeTotal.toLocaleString('en-IN')}
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#FBF7EE]/85">
              and counting
            </span>
          </div>
        </div>
      </div>

      <span
        className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#F5C542] shrink-0 shadow-[0_0_12px_#F5C542] ${
          isOpen ? 'animate-pulse' : 'opacity-65'
        }`}
        title={isOpen ? 'Counting live' : 'Cafe closed right now'}
      />
    </div>
  );
};

export const DailyChaiCounter: React.FC<DailyChaiCounterProps> = ({
  dailyCups,
  isPopupOpen,
  onClosePopup,
  onOpenPopup,
}) => {
  const [liveStats, setLiveStats] = useState(() => getLiveCafeCounterStats(dailyCups));
  const [showScrollBottomPopup, setShowScrollBottomPopup] = useState(false);
  const [scrollPopupDismissed, setScrollPopupDismissed] = useState(false);

  useEffect(() => {
    setLiveStats(getLiveCafeCounterStats(dailyCups));
    const interval = window.setInterval(() => {
      setLiveStats(getLiveCafeCounterStats(dailyCups));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [dailyCups]);

  // Show bottom-of-desktop live counter pop-up whenever user scrolls down
  useEffect(() => {
    const onScroll = () => {
      const scrolledDown = window.scrollY > 380;
      setShowScrollBottomPopup(scrolledDown);
      if (!scrolledDown) {
        setScrollPopupDismissed(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <section
        id="daily-counter"
        className="relative pt-14 pb-16 sm:pt-18 sm:pb-20 bg-[#0F2E1E] text-[#FBF7EE] overflow-hidden"
      >
        <div className="absolute inset-0 tea-leaf-bg opacity-60 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#FBF7EE]">
            Thousands of Cups.{' '}
            <span className="text-[#DFB963] italic">Countless Happy Moments.</span>
          </h2>

          <GoldLiveCounterPill
            cumulativeTotal={liveStats.cumulativeTotalCups}
            cupsPerMinute={liveStats.cupsPerMinute}
            isOpen={liveStats.isOpen}
          />

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <button
              type="button"
              onClick={onOpenPopup}
              className="text-xs font-semibold text-[#DFB963] hover:text-[#FBF7EE] underline underline-offset-4 cursor-pointer"
            >
              Open Live Counter Pop-up
            </button>
            <span className="text-[#FBF7EE]/30">•</span>
            <a
              href={getWhatsAppUrl('Hi Malenadu Malgudi Cafe! I would love to order fresh Malgudi Tea.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EC45D] text-[#072112] text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              Order Fresh Chai on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Scroll-Triggered Bottom Desktop Live Counter Pop-up */}
      {showScrollBottomPopup && !scrollPopupDismissed && !isPopupOpen && (
        <div
          className="hidden sm:block fixed bottom-6 left-6 z-40 w-[390px] max-w-[calc(100vw-300px)] animate-fadeIn"
          role="region"
          aria-label="Live Tea Counter"
        >
          <div className="relative">
            <button
              type="button"
              onClick={() => setScrollPopupDismissed(true)}
              className="absolute -top-2.5 -right-2.5 z-10 w-6 h-6 rounded-full bg-[#0F2E1E] border border-[#C89B3C] text-[#FBF7EE] flex items-center justify-center hover:bg-[#18442D] shadow cursor-pointer"
              aria-label="Minimize live counter pop-up"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenPopup}
              className="w-full text-left cursor-pointer hover:scale-[1.01] transition-transform"
            >
              <GoldLiveCounterPill
                cumulativeTotal={liveStats.cumulativeTotalCups}
                cupsPerMinute={liveStats.cupsPerMinute}
                isOpen={liveStats.isOpen}
                compact
              />
            </button>
          </div>
        </div>
      )}

      {/* Center Live Counter Pop-up Modal */}
      {isPopupOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chai-popup-title"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#163F29] to-[#0A1F14] border-2 border-[#C89B3C]/65 p-6 sm:p-8 text-center text-[#FBF7EE] shadow-2xl space-y-5">
            <button
              type="button"
              onClick={onClosePopup}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#FBF7EE] transition-colors cursor-pointer"
              aria-label="Close Live Counter pop-up"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2">
              <Coffee className="w-5 h-5 text-[#DFB963]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#DFB963]">
                Malenadu Malgudi Cafe • Live Counter
              </span>
            </div>

            <h3 id="chai-popup-title" className="sr-only">
              Live Tea Counter
            </h3>

            <GoldLiveCounterPill
              cumulativeTotal={liveStats.cumulativeTotalCups}
              cupsPerMinute={liveStats.cupsPerMinute}
              isOpen={liveStats.isOpen}
              compact
            />

            <p className="text-xs text-[#FBF7EE]/75">
              {CAFE_INFO.locationShort} • {CAFE_INFO.hours.weekdays}
            </p>

            <div className="flex flex-col gap-2.5">
              <a
                href={getWhatsAppUrl('Namaskara! I would like to order chai / snacks from Malenadu Malgudi Cafe.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EC45D] text-[#072112] font-bold text-sm shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                CHAT / ORDER ON WHATSAPP
              </a>
              <button
                type="button"
                onClick={onClosePopup}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-xs font-medium text-[#FBF7EE] cursor-pointer"
              >
                Continue to Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
