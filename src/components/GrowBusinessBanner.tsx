import React from 'react';

interface GrowBusinessBannerProps {
  onOpenFranchise: () => void;
}

export const GrowBusinessBanner: React.FC<GrowBusinessBannerProps> = ({ onOpenFranchise }) => {
  return (
    <section className="relative bg-[#151A17] text-white py-20 sm:py-28 overflow-hidden">
      {/* Decorative Double Curved Lines (Matching 3rd Reference Photo) */}
      <svg
        viewBox="0 0 400 400"
        className="absolute right-0 top-0 h-full w-64 sm:w-96 opacity-85 pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M180,-20 C260,80 340,180 280,420"
          stroke="#FAF6EE"
          strokeWidth="6"
        />
        <path
          d="M205,-20 C285,80 365,180 305,420"
          stroke="#F5C542"
          strokeWidth="3"
        />
      </svg>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <p className="text-sm sm:text-base uppercase tracking-[0.25em] text-[#F5C542] font-semibold">
          Spreading All Over Karnataka
        </p>

        <h2 className="text-4xl sm:text-6xl font-light tracking-tight text-white">
          We Grow Every Business
        </h2>

        <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto">
          Join us and build a thriving Malnad chai franchise in your city across Karnataka.
        </p>

        <div className="pt-3">
          <button
            type="button"
            onClick={onOpenFranchise}
            className="px-7 py-3 rounded-full border border-[#F5C542] text-[#F5C542] hover:bg-[#F5C542] hover:text-[#151A17] font-semibold text-sm transition-colors cursor-pointer"
          >
            Start Franchise Enquiry
          </button>
        </div>
      </div>
    </section>
  );
};
