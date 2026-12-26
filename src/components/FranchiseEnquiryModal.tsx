import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { getWhatsAppUrl } from '../data/cafeData';

interface FranchiseEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FranchiseEnquiryModal: React.FC<FranchiseEnquiryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = [
      '*Franchise Enquiry – Malenadu Malgudi Cafe*',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Budget: ${budget || 'Not specified'} Lakhs`,
      `Location: ${location}`,
      `Message: ${message}`,
    ].join('\n');

    window.open(getWhatsAppUrl(summary), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Franchise Enquiry"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white text-[#1A2621] shadow-2xl p-6 sm:p-10">
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#FAF6EE] hover:bg-[#EFE8D8] text-[#0F3D2E] cursor-pointer"
          aria-label="Close Franchise Enquiry"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <CheckCircle2 className="w-14 h-14 text-[#25D366] mx-auto" />
            <h3 className="font-serif-display text-3xl font-bold text-[#0F3D2E]">
              Franchise Enquiry Ready on WhatsApp!
            </h3>
            <p className="text-sm text-[#4A5A52] max-w-md mx-auto">
              Thank you, {name}. Your franchise details have been formatted for WhatsApp. We typically respond within 1–2 business days.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-full bg-[#0F3D2E] text-white text-sm font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-12 gap-8 items-center">
            {/* Left Form (Matching 2nd Reference Photo) */}
            <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4">
              <div>
                <h2 className="text-3xl sm:text-4xl font-light text-[#0F3D2E]">
                  Franchise Enquiry
                </h2>
                <p className="text-sm text-[#4A5A52] mt-1">
                  Partner with Karnataka&apos;s trusted Malnad tea brand. Share your details below.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fe-name" className="block text-xs font-semibold text-[#1A2621] mb-1">
                    Name *
                  </label>
                  <input
                    id="fe-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D9D4C7] text-sm focus:outline-none focus:border-[#0F3D2E]"
                  />
                </div>
                <div>
                  <label htmlFor="fe-phone" className="block text-xs font-semibold text-[#1A2621] mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="fe-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D9D4C7] text-sm focus:outline-none focus:border-[#0F3D2E]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fe-email" className="block text-xs font-semibold text-[#1A2621] mb-1">
                    Email *
                  </label>
                  <input
                    id="fe-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@mail.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D9D4C7] text-sm focus:outline-none focus:border-[#0F3D2E]"
                  />
                </div>
                <div>
                  <label htmlFor="fe-budget" className="block text-xs font-semibold text-[#1A2621] mb-1">
                    Budget *
                  </label>
                  <input
                    id="fe-budget"
                    type="text"
                    required
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="* Lakhs"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D9D4C7] text-sm focus:outline-none focus:border-[#0F3D2E]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="fe-location" className="block text-xs font-semibold text-[#1A2621] mb-1">
                  Location *
                </label>
                <input
                  id="fe-location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="*Bengaluru / Shivamogga / Karnataka"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D9D4C7] text-sm focus:outline-none focus:border-[#0F3D2E]"
                />
              </div>

              <div>
                <label htmlFor="fe-message" className="block text-xs font-semibold text-[#1A2621] mb-1">
                  Message *
                </label>
                <textarea
                  id="fe-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write down your message"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D9D4C7] text-sm focus:outline-none focus:border-[#0F3D2E]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-[#6B5444]">
                  We typically respond within 1–2 business days.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F3D2E] hover:bg-[#175742] text-white font-semibold text-sm shadow cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit via WhatsApp
                </button>
              </div>
            </form>

            {/* Right Real Café Photo */}
            <div className="md:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-[#E6DEC8] aspect-[4/4]">
                <img
                  src="/images/space-1.jpg"
                  alt="Malenadu Malgudi Cafe outlet space in Shivamogga"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
