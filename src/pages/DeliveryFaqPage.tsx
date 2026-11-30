import React, { useState } from 'react';
import { SITE_CONFIG, isDeliveryFaqPageLive } from '../config/siteConfig';
import { NotFoundPage } from './NotFoundPage';
import { MapPin, Clock, CreditCard, ChevronDown, HelpCircle, Bike } from 'lucide-react';

interface DeliveryFaqPageProps {
  onNavigate?: (path: string, e?: React.MouseEvent) => void;
}

export const DeliveryFaqPage: React.FC<DeliveryFaqPageProps> = ({ onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  if (!isDeliveryFaqPageLive()) {
    return <NotFoundPage onNavigate={onNavigate} />;
  }

  return (
    <div className="py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[26px] p-6 sm:p-8 mb-8 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--coral)] mb-2">
            <Bike className="w-4 h-4 text-[var(--golden)]" />
            <span>Karachi Delivery Service</span>
          </div>

          <h1 className="hero-headline font-serif font-black text-[var(--espresso)] tracking-tight">
            Delivery and FAQs
          </h1>

          <p className="mt-3 text-sm sm:text-base text-[var(--espresso-muted)] max-w-2xl leading-relaxed">
            We deliver all over Karachi. Orders are confirmed on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Delivery Details Bento Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Coverage Card */}
            <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-6 shadow-2xs">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[var(--cream)] flex items-center justify-center shrink-0 clay-icon-badge">
                  <MapPin className="w-5 h-5 text-[var(--golden)]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[var(--espresso)]">
                    Delivery Coverage
                  </h3>
                  <p className="text-sm font-bold text-[var(--espresso)] mt-1">
                    {SITE_CONFIG.delivery.coverage}
                  </p>
                  {SITE_CONFIG.DELIVERY_CHARGES_TEXT ? (
                    <p className="text-xs text-[var(--espresso-muted)] mt-1">
                      {SITE_CONFIG.DELIVERY_CHARGES_TEXT}
                    </p>
                  ) : null}
                  {SITE_CONFIG.MIN_ORDER_TEXT ? (
                    <p className="text-xs text-[var(--espresso-muted)] mt-1 font-medium">
                      Minimum order: {SITE_CONFIG.MIN_ORDER_TEXT}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Operating Hours (if provided) */}
            {SITE_CONFIG.HOURS_TEXT ? (
              <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-6 shadow-2xs">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[var(--cream)] flex items-center justify-center shrink-0 clay-icon-badge">
                    <Clock className="w-5 h-5 text-[var(--golden)]" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[var(--espresso)]">
                      Operating Hours
                    </h3>
                    <p className="text-sm font-bold text-[var(--espresso)] mt-1">
                      {SITE_CONFIG.HOURS_TEXT}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Service Areas (if provided) */}
            {SITE_CONFIG.SERVICE_AREAS && SITE_CONFIG.SERVICE_AREAS.length > 0 ? (
              <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-6 shadow-2xs">
                <h3 className="text-xs font-bold text-[var(--espresso)] mb-2">
                  Key Service Areas
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {SITE_CONFIG.SERVICE_AREAS.map((area, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-lg bg-[var(--cream)] border border-[var(--cream-border)] text-[var(--espresso)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Payment Options */}
            <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-6 shadow-2xs">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[var(--cream)] flex items-center justify-center shrink-0 clay-icon-badge">
                  <CreditCard className="w-5 h-5 text-[var(--golden)]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[var(--espresso)]">
                    Payment Options
                  </h3>
                  <p className="text-xs text-[var(--espresso-muted)] mt-1 leading-relaxed">
                    {SITE_CONFIG.delivery.paymentNote}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {SITE_CONFIG.delivery.paymentMethods.map((m, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-0.5 rounded bg-[var(--cream)] border border-[var(--cream-border)] text-[var(--espresso)]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Verified FAQs */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="w-4 h-4 text-[var(--coral)]" />
              <h2 className="font-serif font-bold text-lg text-[var(--espresso)]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {SITE_CONFIG.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[var(--cream-border)] rounded-[20px] bg-[var(--cream-card)] overflow-hidden shadow-2xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-serif font-bold text-sm sm:text-base text-[var(--espresso)] hover:bg-[var(--color-literal-fdf3e7)] transition-colors cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--espresso-muted)] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--golden)]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed border-t border-[var(--cream-border)]/60 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
