import React from 'react';
import { CAFE_INFO } from '../data/cafeData';

interface MetricsWaveBandProps {
  dailyCups: number;
}

export const MetricsWaveBand: React.FC<MetricsWaveBandProps> = ({ dailyCups }) => {
  return (
    <section className="relative bg-[#D8EAE0] text-[#0F3D2E] pt-16 sm:pt-20 pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0F3D2E] leading-tight">
              Key Metrics of
              <span className="block text-[#C2593F]">Our Daily Craft</span>
            </h2>
            <p className="text-sm sm:text-base text-[#294B3E] leading-relaxed">
              From early-morning filter coffee to evening Malgudi Tea in {CAFE_INFO.locationShort}, every cup is brewed fresh to order.
            </p>
            <div className="pt-3">
              <a
                href="#contact"
                className="inline-flex items-center px-7 py-2.5 rounded-full border border-[#0F3D2E] text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-white font-semibold text-sm transition-colors"
              >
                Contact us
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8 text-center sm:text-left">
            <div>
              <p className="text-5xl sm:text-6xl font-bold tracking-tight text-[#0F3D2E] tabular-nums">
                {dailyCups.toLocaleString('en-IN')}+
              </p>
              <p className="text-sm sm:text-base font-medium text-[#294B3E] mt-2">
                Total Cups Brewed Every Single Day
              </p>
            </div>

            <div>
              <p className="text-5xl sm:text-6xl font-bold tracking-tight text-[#C2593F]">
                2021
              </p>
              <p className="text-sm sm:text-base font-medium text-[#294B3E] mt-2">
                Serving Durgigudi, Shivamogga Since
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Wave into White Footer */}
      <svg
        viewBox="0 0 1440 90"
        className="w-full h-12 sm:h-20 block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,55 C360,-10 1080,-10 1440,55 L1440,90 L0,90 Z"
          fill="#FFFFFF"
        />
      </svg>
    </section>
  );
};
