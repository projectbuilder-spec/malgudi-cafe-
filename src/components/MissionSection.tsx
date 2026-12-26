import React from 'react';
import { Map, FileText, Gem } from 'lucide-react';

export const MissionSection: React.FC = () => {
  return (
    <section className="pt-16 pb-16 sm:pt-20 sm:pb-24 bg-[#FAF6EE] text-[#1A2621] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Decorative Title */}
        <div className="relative inline-block">
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -top-2 -left-4 w-52 h-11 bg-[#D8EAE0] rounded-xl -rotate-2"
          />
          <h2 className="relative font-serif-display text-4xl sm:text-6xl font-bold tracking-wide text-[#0F3D2E] leading-tight">
            MALENADU MALGUDI
            <span className="block text-[#C2593F] font-semibold mt-1">
              AMRUTHA CHAHA
            </span>
          </h2>
        </div>

        {/* 3-Column Mission / Vision / Goal */}
        <div className="mt-14 grid sm:grid-cols-3 gap-10 max-w-4xl mx-auto">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#D8EAE0] text-[#0F3D2E] flex items-center justify-center mx-auto">
              <Map className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-[#0F3D2E]">Our Mission</h3>
            <p className="text-sm text-[#4A5A52] leading-relaxed">
              Brew authentic Malnad chai, traditional Karnataka filter kaapi, and fresh 100% vegetarian snacks every day in Durgigudi.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F3DFD7] text-[#C2593F] flex items-center justify-center mx-auto">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-[#0F3D2E]">Our Vision</h3>
            <p className="text-sm text-[#4A5A52] leading-relaxed">
              Keep Shivamogga&apos;s tea culture warm, welcoming, and affordable—where friends, families, and students gather daily.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#D8EAE0] text-[#0F3D2E] flex items-center justify-center mx-auto">
              <Gem className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-[#0F3D2E]">Our Goal</h3>
            <p className="text-sm text-[#4A5A52] leading-relaxed">
              Serve consistent, freshly brewed flavour in every single cup from 6:30 AM to 9:00 PM, Monday through Saturday.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
