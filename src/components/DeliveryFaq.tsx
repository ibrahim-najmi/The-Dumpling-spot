import React, { useState } from 'react';
import { ChevronDown, MapPin, Clock, CreditCard, HelpCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const DeliveryFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const hasHours = Boolean(SITE_CONFIG.hours.timing || SITE_CONFIG.hours.days);

  return (
    <section id="faq" className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Delivery Info Bento Stack */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs font-bold text-[var(--coral)]">
                Karachi Delivery
              </span>
              <h2 className="section-headline font-serif font-black text-[var(--espresso)] mt-1">
                Delivery All Over Karachi
              </h2>
              <p className="mt-2 text-sm text-[var(--espresso-muted)] leading-relaxed">
                Confirm your order and delivery area directly on WhatsApp.
              </p>
            </div>

            {/* Bento Grid Cards for Delivery info */}
            <div className="grid grid-cols-1 gap-4">
              {/* Bento Card 1: Coverage */}
              <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-5 sm:p-6 shadow-[var(--shadow-literal-1)] hover:shadow-[var(--shadow-literal-2)] transition-ui">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-[14px] bg-[var(--cream)] flex items-center justify-center shrink-0 clay-icon-badge">
                    <MapPin className="w-5 h-5 text-[var(--golden)]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[var(--espresso)]">
                      Delivery Coverage
                    </h4>
                    <p className="text-sm sm:text-base text-[var(--espresso)] font-bold mt-0.5">
                      {SITE_CONFIG.delivery.coverage}
                    </p>
                    <p className="text-xs text-[var(--espresso-muted)] mt-1 leading-relaxed">
                      {SITE_CONFIG.DELIVERY_CHARGES_TEXT || 'Delivery charges extra, confirmed on WhatsApp based on your drop-off area.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bento Card 2: Operating Hours (Only rendered when configured) */}
              {hasHours && (
                <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-5 sm:p-6 shadow-[var(--shadow-literal-1)] hover:shadow-[var(--shadow-literal-2)] transition-ui">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-[14px] bg-[var(--cream)] flex items-center justify-center shrink-0 clay-icon-badge">
                      <Clock className="w-5 h-5 text-[var(--golden)]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[var(--espresso)]">
                        Operating Hours
                      </h4>
                      {SITE_CONFIG.hours.timing && (
                        <p className="text-sm sm:text-base text-[var(--espresso)] font-bold mt-0.5">
                          {SITE_CONFIG.hours.timing}
                        </p>
                      )}
                      {SITE_CONFIG.hours.days && (
                        <p className="text-xs text-[var(--espresso-muted)] mt-1">
                          {SITE_CONFIG.hours.days}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Bento Card 3: Payment Options */}
              <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-5 sm:p-6 shadow-[var(--shadow-literal-1)] hover:shadow-[var(--shadow-literal-2)] transition-ui">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-[14px] bg-[var(--cream)] flex items-center justify-center shrink-0 clay-icon-badge">
                    <CreditCard className="w-5 h-5 text-[var(--golden)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[var(--espresso)]">
                      Payment Options
                    </h4>
                    <p className="text-sm sm:text-base text-[var(--espresso)] font-bold mt-0.5">
                      Confirm on WhatsApp as per your convenience
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {SITE_CONFIG.delivery.paymentMethods.map((method, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-medium px-2.5 py-1 rounded-xl bg-[var(--cream)] border border-[var(--cream-border)] text-[var(--espresso)]"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive FAQs */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="w-4 h-4 text-[var(--coral)]" />
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--espresso)]">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-3">
              {SITE_CONFIG.faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[var(--cream-border)] rounded-[20px] bg-[var(--cream-card)] shadow-[var(--shadow-literal-3)] overflow-hidden transition-ui"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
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
    </section>
  );
};
