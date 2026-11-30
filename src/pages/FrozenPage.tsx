import React, { useState, useEffect, useRef } from 'react';
import { SITE_CONFIG, isFrozenPageLive } from '../config/siteConfig';
import { NotFoundPage } from './NotFoundPage';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import {
  Snowflake,
  Bike,
  MessageCircle,
  HelpCircle,
  Package,
  Flame,
  Archive,
} from 'lucide-react';

interface FrozenPageProps {
  onNavigate?: (path: string, e?: React.MouseEvent) => void;
}

type FrozenCategoryKey = 'all' | 'steamed' | 'panfried' | 'gravy';

export const FrozenPage: React.FC<FrozenPageProps> = ({ onNavigate }) => {
  const { getWhatsAppOrderUrl } = useCart();
  const orderUrl = getWhatsAppOrderUrl();
  const [activeTab, setActiveTab] = useState<FrozenCategoryKey>('all');
  const tabListRef = useRef<HTMLDivElement>(null);

  const sectionRefs = {
    steamed: useRef<HTMLDivElement>(null),
    panfried: useRef<HTMLDivElement>(null),
    gravy: useRef<HTMLDivElement>(null),
  };

  if (!isFrozenPageLive()) {
    return <NotFoundPage onNavigate={onNavigate} />;
  }

  // Filter items where frozen !== false
  const frozenEligible = SITE_CONFIG.menu.filter((item) => item.frozen !== false);
  const steamedItems = frozenEligible.filter((item) => item.category === 'steamed');
  const panfriedItems = frozenEligible.filter((item) => item.category === 'panfried');
  const gravyItems = frozenEligible.filter((item) => item.category === 'gravy');

  const scrollToSection = (cat: 'steamed' | 'panfried' | 'gravy') => {
    setActiveTab(cat);
    const el = sectionRefs[cat].current;
    if (el) {
      const yOffset = -120;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    tabListRef.current
      ?.querySelector<HTMLElement>('[data-active-tab="true"]')
      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  }, [activeTab]);

  // Optional "Good to know" items - ONLY non-empty fields rendered per Rule 0
  const hasCooking = Boolean(
    SITE_CONFIG.FROZEN_COOKING_TEXT && SITE_CONFIG.FROZEN_COOKING_TEXT.trim() !== ''
  );
  const hasStorage = Boolean(
    SITE_CONFIG.FROZEN_STORAGE_TEXT && SITE_CONFIG.FROZEN_STORAGE_TEXT.trim() !== ''
  );
  const hasPackaging = Boolean(
    SITE_CONFIG.FROZEN_PACKAGING_TEXT && SITE_CONFIG.FROZEN_PACKAGING_TEXT.trim() !== ''
  );
  const showGoodToKnow = hasCooking || hasStorage || hasPackaging;

  const orderSteps = [
    {
      num: '01',
      title: 'Pick your flavors and pack sizes',
      desc: 'Choose your dumplings in 6 or 12 pieces packs.',
    },
    {
      num: '02',
      title: 'Click "Order on WhatsApp"',
      desc: 'Add items to your cart and send your ready-made order list directly to WhatsApp.',
    },
    {
      num: '03',
      title: 'Confirm delivery and convenient payment',
      desc: 'Confirm your drop-off details and payment method (COD, bank transfer, Easypaisa, or JazzCash) on WhatsApp.',
    },
  ];

  return (
    <div className="py-3 sm:py-6 space-y-5 sm:space-y-8">
      {/* 1. Header Banner with exact H1 and Subtitle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[26px] p-4 sm:p-8 shadow-[var(--shadow-literal-1)]">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--coral)] mb-2">
            <Snowflake className="w-4 h-4 text-[var(--golden)]" />
            <span>Ready-to-Cook Packs</span>
          </div>

          <h1 className="hero-headline font-serif font-black text-[var(--espresso)] tracking-tight">
            Frozen Dumplings in Karachi
          </h1>

          <p className="mt-3 text-base sm:text-lg text-[var(--espresso)] font-medium max-w-2xl leading-relaxed">
            Same menu, Rs 100 less than the ready-to-eat price. Order on WhatsApp.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[var(--espresso-muted)] font-medium">
            <div className="flex items-center gap-1.5">
              <Bike className="w-4 h-4 text-[var(--golden)] shrink-0" />
              <span>Delivery all over Karachi.</span>
            </div>
            <span className="hidden sm:inline">·</span>
            <span>All packs prepared and delivered frozen for home cooking.</span>
          </div>
        </div>
      </div>

      {/* 2. Sticky Category Navigation Tabs */}
      <div className="sticky top-16 md:top-20 z-30 bg-[var(--cream)]/95 backdrop-blur-md py-3 border-y border-[var(--cream-border)] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div ref={tabListRef} className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth">
            <button
              type="button"
              data-active-tab={activeTab === 'all'}
              onClick={() => {
                setActiveTab('all');
                window.scrollTo({ top: 120, behavior: 'smooth' });
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-ui whitespace-nowrap cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[var(--espresso)] text-[var(--cream)] shadow-sm'
                  : 'bg-[var(--cream-card)] text-[var(--espresso)] hover:bg-[var(--cream-surface)] border border-[var(--cream-border)]'
              }`}
            >
              All Frozen Packs ({frozenEligible.length})
            </button>
            <button
              type="button"
              data-active-tab={activeTab === 'steamed'}
              onClick={() => scrollToSection('steamed')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-ui whitespace-nowrap cursor-pointer ${
                activeTab === 'steamed'
                  ? 'bg-[var(--espresso)] text-[var(--cream)] shadow-sm'
                  : 'bg-[var(--cream-card)] text-[var(--espresso)] hover:bg-[var(--cream-surface)] border border-[var(--cream-border)]'
              }`}
            >
              Steamed ({steamedItems.length})
            </button>
            <button
              type="button"
              data-active-tab={activeTab === 'panfried'}
              onClick={() => scrollToSection('panfried')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-ui whitespace-nowrap cursor-pointer ${
                activeTab === 'panfried'
                  ? 'bg-[var(--espresso)] text-[var(--cream)] shadow-sm'
                  : 'bg-[var(--cream-card)] text-[var(--espresso)] hover:bg-[var(--cream-surface)] border border-[var(--cream-border)]'
              }`}
            >
              Pan-Fried ({panfriedItems.length})
            </button>
            <button
              type="button"
              data-active-tab={activeTab === 'gravy'}
              onClick={() => scrollToSection('gravy')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-ui whitespace-nowrap cursor-pointer ${
                activeTab === 'gravy'
                  ? 'bg-[var(--espresso)] text-[var(--cream)] shadow-sm'
                  : 'bg-[var(--cream-card)] text-[var(--espresso)] hover:bg-[var(--cream-surface)] border border-[var(--cream-border)]'
              }`}
            >
              Gravy Dumplings ({gravyItems.length})
            </button>
          </div>

          {orderUrl && <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[var(--golden)] text-[var(--espresso)] rounded-lg text-xs font-bold hover:bg-[var(--golden-hover)] transition-ui cursor-pointer shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            <span>Order on WhatsApp</span>
          </a>}
        </div>
      </div>

      {/* 3. Products Section with H2: Frozen Dumplings Menu & Prices */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 pb-3 border-b border-[var(--cream-border)] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="section-headline font-serif font-black text-[var(--espresso)]">
              Frozen Dumplings Menu & Prices
            </h2>
            <p className="text-xs sm:text-sm text-[var(--espresso-muted)] mt-1">
              Select 6 or 12 pieces.
            </p>
          </div>
        </div>

        {/* Steamed Section */}
        {steamedItems.length > 0 && (
          <div ref={sectionRefs.steamed} className="scroll-mt-36 mb-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--espresso)]">
                Steamed Dumplings (Frozen Packs)
              </h3>
              <span className="text-xs text-[var(--espresso-muted)] font-medium">
                {steamedItems.length} items
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {steamedItems.map((item, index) => (
                <ProductCard key={item.id} item={item} mode="frozen" priority={index < 3} />
              ))}
            </div>
          </div>
        )}

        {/* Pan-Fried Section */}
        {panfriedItems.length > 0 && (
          <div ref={sectionRefs.panfried} className="scroll-mt-36 mb-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--espresso)]">
                Pan-Fried Dumplings (Frozen Packs)
              </h3>
              <span className="text-xs text-[var(--espresso-muted)] font-medium">
                {panfriedItems.length} items
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {panfriedItems.map((item) => (
                <ProductCard key={item.id} item={item} mode="frozen" />
              ))}
            </div>
          </div>
        )}

        {/* Gravy Dumplings Section */}
        {gravyItems.length > 0 && (
          <div ref={sectionRefs.gravy} className="scroll-mt-36 mb-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--espresso)]">
                Gravy Dumplings (Frozen Packs)
              </h3>
              <span className="text-xs text-[var(--espresso-muted)] font-medium">
                {gravyItems.length} item
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {gravyItems.map((item) => (
                <ProductCard key={item.id} item={item} mode="frozen" />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 4. Optional "Good to know" block (Rendered ONLY if at least one field is provided by owner) */}
      {showGoodToKnow && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[26px] p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-4 h-4 text-[var(--coral)]" />
              <span className="text-xs font-bold text-[var(--coral)]">
                Information
              </span>
            </div>
            <h2 className="section-headline font-serif font-black text-[var(--espresso)] mb-6">
              Good to Know
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {hasCooking && (
                <div className="p-5 bg-[var(--cream)] rounded-2xl border border-[var(--cream-border)]">
                  <div className="flex items-center gap-2 mb-2">
                    <Flame className="w-4 h-4 text-[var(--golden)]" />
                    <h3 className="font-serif font-bold text-base text-[var(--espresso)]">
                      Cooking
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed whitespace-pre-line">
                    {SITE_CONFIG.FROZEN_COOKING_TEXT}
                  </p>
                </div>
              )}

              {hasStorage && (
                <div className="p-5 bg-[var(--cream)] rounded-2xl border border-[var(--cream-border)]">
                  <div className="flex items-center gap-2 mb-2">
                    <Archive className="w-4 h-4 text-[var(--golden)]" />
                    <h3 className="font-serif font-bold text-base text-[var(--espresso)]">
                      Storage
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed whitespace-pre-line">
                    {SITE_CONFIG.FROZEN_STORAGE_TEXT}
                  </p>
                </div>
              )}

              {hasPackaging && (
                <div className="p-5 bg-[var(--cream)] rounded-2xl border border-[var(--cream-border)]">
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="w-4 h-4 text-[var(--golden)]" />
                    <h3 className="font-serif font-bold text-base text-[var(--espresso)]">
                      Packaging
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed whitespace-pre-line">
                    {SITE_CONFIG.FROZEN_PACKAGING_TEXT}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 5. How to Order Frozen Dumplings Online (H2) */}
      <section className="py-10 bg-[var(--cream-card)] border-t border-b border-[var(--cream-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-[var(--coral)]">
              Simple Steps
            </span>
            <h2 className="section-headline font-serif font-black text-[var(--espresso)] mt-1">
              How to Order Frozen Dumplings Online
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--espresso-muted)]">
              Stock your freezer in three quick steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {orderSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-[var(--cream)] border border-[var(--cream-border)] rounded-[22px] p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif font-black text-2xl text-[var(--golden)] block mb-2">
                    {step.num}
                  </span>
                  <h3 className="font-serif font-bold text-base text-[var(--espresso)] mb-2">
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

      {/* 6. Delivery All Over Karachi (H2) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--espresso)] text-[var(--cream)] rounded-[24px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[var(--golden)] text-[var(--espresso)] flex items-center justify-center shrink-0">
              <Bike className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg sm:text-xl text-[var(--cream)]">
                Delivery All Over Karachi
              </h2>
              <p className="text-xs sm:text-sm text-[var(--cream)]/80 mt-0.5">
                We deliver all over Karachi. Delivery charges confirmed on WhatsApp based on your drop-off area.
              </p>
            </div>
          </div>

          {orderUrl && <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] font-bold text-sm rounded-xl transition-ui clay-cta-button active:scale-95 shrink-0 cursor-pointer"
          >
            Order on WhatsApp
          </a>}
        </div>
      </section>
    </div>
  );
};
