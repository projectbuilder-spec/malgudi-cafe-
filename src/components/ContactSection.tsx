import React from 'react';
import { MapPin, Phone, Clock, Navigation, MessageCircle } from 'lucide-react';
import { CAFE_INFO, getWhatsAppUrl } from '../data/cafeData';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FBF7EE] text-[#3B2314]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F2E1E]/10 text-[#0F2E1E] text-xs font-semibold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5" />
            Visit Us in Durgigudi
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#0F2E1E]">
            Drop By for a Fresh Cup
          </h2>
          <p className="text-sm sm:text-base text-[#5C3A21]">
            Find us on Savar Line Road, Durgigudi, Shivamogga — or reach us in one tap on WhatsApp or phone.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#0F2E1E] text-[#FBF7EE] p-7 sm:p-9 shadow-xl flex flex-col justify-between space-y-7 border border-[#C89B3C]/35">
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#DFB963] font-semibold">
                  {CAFE_INFO.alternateName}
                </p>
                <h3 className="font-serif-display text-3xl font-bold mt-1">
                  {CAFE_INFO.name}
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#DFB963] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#FBF7EE]">Address</p>
                    <p className="text-[#FBF7EE]/80 leading-relaxed mt-0.5">
                      {CAFE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#DFB963] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#FBF7EE]">Phone &amp; WhatsApp</p>
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="text-[#DFB963] hover:underline font-medium mt-0.5 inline-block"
                    >
                      {CAFE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#DFB963] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#FBF7EE]">Opening Hours</p>
                    <p className="text-[#FBF7EE]/80 mt-0.5">{CAFE_INFO.hours.weekdays}</p>
                    <p className="text-[#DFB963] font-medium mt-0.5">{CAFE_INFO.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <a
                href={getWhatsAppUrl('Namaskara Malenadu Malgudi Cafe! I would like to chat / order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EC45D] text-[#072112] font-bold text-sm shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                CHAT / ORDER ON WHATSAPP
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#FBF7EE]/10 hover:bg-[#FBF7EE]/20 border border-[#C89B3C]/40 text-[#FBF7EE] font-semibold text-xs sm:text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#DFB963]" />
                  Call Now
                </a>
                <a
                  href={CAFE_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#C89B3C] hover:bg-[#DFB963] text-[#1D1109] font-bold text-xs sm:text-sm transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#E2D5BC] shadow-sm min-h-[360px] bg-[#E8DEC8]">
            <iframe
              title="Malenadu Malgudi Cafe Location Map - Durgigudi, Shivamogga"
              src={CAFE_INFO.mapsEmbedUrl}
              className="w-full h-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
