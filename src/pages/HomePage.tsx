import React, { useState } from 'react';
import { MessageCircle, ArrowRight, ChevronDown, HelpCircle, Bike, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG, isDeliveryFaqPageLive } from '../config/siteConfig';
import { useCart } from '../context/CartContext';
import { HomeCategoryCards } from '../components/HomeCategoryCards';
import { ImageWithPlaceholder } from '../components/Mascot';

interface HomePageProps {
  onNavigate?: (path: string, e?: React.MouseEvent) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { getWhatsAppOrderUrl } = useCart();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const orderUrl = getWhatsAppOrderUrl();

  const handleNav = (path: string, e: React.MouseEvent) => {
    if (onNavigate) {
      onNavigate(path, e);
    }
  };

  const showFaqOnHome = !isDeliveryFaqPageLive();

  const steps = [
    {
      num: '01',
      title: 'Pick your dumplings',
      desc: 'Browse steamed, pan-fried, or gravy dumplings. Choose 6 or 12 pieces per pack.',
    },
    {
      num: '02',
      title: 'Send on WhatsApp',
      desc: 'One tap sends your itemized order, name, and address directly to WhatsApp.',
    },
    {
      num: '03',
      title: 'Delivered to your door',
      desc: 'Order confirmed on WhatsApp and delivered to your doorstep all over Karachi.',
    },
  ];

  return (
    <div className="space-y-4">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-5 pb-7 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-14 border-b border-[var(--cream-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Heading, Subtext, CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-[var(--espresso-muted)]">
                <Bike className="w-4 h-4 text-[var(--golden)]" />
                <span>Delivery All Over Karachi</span>
              </div>

              {/* Exact H1 requested */}
              <h1 className="hero-headline font-serif font-black text-[var(--espresso)] tracking-tight">
                Dumplings Delivery in Karachi
              </h1>

              <p className="mt-3 text-base sm:text-lg text-[var(--espresso)]/90 max-w-xl font-normal leading-relaxed">
                Ready-to-eat steamed, crispy pan-fried dumplings, and gravy dumplings. Pick your pack and send your order to WhatsApp.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
                {orderUrl && <a
                  href={orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] font-bold text-sm sm:text-base rounded-2xl clay-cta-button active:scale-95 transition-ui cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Order on WhatsApp</span>
                </a>}

                <a
                  href="/menu/"
                  onClick={(e) => handleNav('/menu/', e)}
                  className="flex items-center justify-center gap-2 px-5 py-3.5 bg-[var(--cream-card)] hover:bg-[var(--cream-surface)] text-[var(--espresso)] border border-[var(--cream-border)] font-bold text-sm sm:text-base rounded-2xl transition-ui cursor-pointer shadow-2xs hover:shadow-xs"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-[var(--espresso-muted)]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Payment is as per your convenience, confirmed on WhatsApp.</span>
              </div>
            </div>

            {/* Right Column: Hero photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-[26px] overflow-hidden border border-[var(--cream-border)] shadow-[var(--shadow-literal-4)] bg-[var(--cream-card)]">
                <ImageWithPlaceholder
                  src={SITE_CONFIG.images.hero.path}
                  alt="Dumplings in Karachi"
                  aspectRatio="4:3"
                  className="w-full object-cover"
                  itemTitle="The Dumpling Spot"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Cards with "from Rs X" */}
      <HomeCategoryCards onNavigate={onNavigate} />

      {/* 3. Short Delivery Line */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-[var(--espresso)] text-[var(--cream)] rounded-[20px] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[var(--golden)] text-[var(--espresso)] flex items-center justify-center shrink-0">
              <Bike className="w-5 h-5" />
            </div>
            <div>
              <p className="font-serif font-bold text-base sm:text-lg text-[var(--cream)]">
                We deliver all over Karachi.
              </p>
              <p className="text-xs text-[var(--cream)]/80 mt-0.5">
                Delivery charges confirmed on WhatsApp based on your drop-off area.
              </p>
            </div>
          </div>
          {orderUrl && <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[var(--golden)] text-[var(--espresso)] font-bold text-xs rounded-xl hover:bg-[var(--golden-hover)] transition-ui shrink-0 cursor-pointer"
          >
            Inquire on WhatsApp
          </a>}
        </div>
      </section>

      {/* 4. How It Works (3 Steps) */}
      <section className="py-12 md:py-16 bg-[var(--cream-card)] border-t border-b border-[var(--cream-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-[var(--coral)]">
              Easy Ordering
            </span>
            <h2 className="section-headline font-serif font-black text-[var(--espresso)] mt-1.5">
              How to Order
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--espresso-muted)]">
              Pick your pack and send directly to WhatsApp in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="bg-[var(--cream)] border border-[var(--cream-border)] rounded-[24px] p-6 sm:p-7 shadow-[var(--shadow-literal-1)] flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif font-black text-2xl sm:text-3xl text-[var(--golden)] block mb-3">
                    {step.num}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-[var(--espresso)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs (Rendered on Home ONLY if /delivery-faq/ is NOT live) */}
      {showFaqOnHome && (
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-3">
              <HelpCircle className="w-4 h-4 text-[var(--coral)]" />
              <span className="text-xs font-bold text-[var(--coral)]">
                Common Questions
              </span>
            </div>
            <h2 className="section-headline font-serif font-black text-[var(--espresso)] mb-6">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {SITE_CONFIG.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[var(--cream-border)] rounded-[20px] bg-[var(--cream-card)] overflow-hidden transition-ui shadow-2xs"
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
        </section>
      )}
    </div>
  );
};
