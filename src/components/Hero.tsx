import React from 'react';
import { MessageCircle, ArrowDown, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SITE_CONFIG } from '../config/siteConfig';
import { ImageWithPlaceholder } from './Mascot';
import { useRouter } from '../router';

export const Hero: React.FC = () => {
  const { navigate } = useRouter();
  const { getWhatsAppOrderUrl } = useCart();
  const heroImage = SITE_CONFIG.images.hero;
  const orderUrl = getWhatsAppOrderUrl();

  return (
    <section className="relative overflow-hidden pt-4 pb-8 md:pt-8 md:pb-10 border-b border-[var(--cream-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Column: Copy & CTAs (Compact, high impact) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Area badge */}
            <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-[var(--espresso-muted)]">
              <span className="inline-block w-2 h-2 rounded-full bg-[var(--coral)]" aria-hidden="true" />
              <span>Karachi City-Wide Delivery</span>
              <span aria-hidden="true">·</span>
              <span>Steamed & Pan-Fried</span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-headline font-serif font-black text-[var(--espresso)] tracking-tight">
              Dumplings Delivery in Karachi
            </h1>

            {/* Supporting Line */}
            <p className="mt-3 text-base sm:text-lg text-[var(--espresso)]/90 max-w-xl font-normal leading-relaxed">
              Karachi bhar me delivery. Order karna bas ek WhatsApp message door hai.
            </p>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              {orderUrl && <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] font-bold text-sm sm:text-base rounded-2xl clay-cta-button active:scale-95 transition-ui cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 text-[var(--espresso)] fill-current" />
                <span>Order on WhatsApp</span>
              </a>}

              <a
                href="/#menu"
                onClick={(e) => navigate('/#menu', e)}
                className="flex items-center justify-center gap-2 px-5 py-3.5 bg-[var(--cream-card)] hover:bg-[var(--cream-surface)] text-[var(--espresso)] border border-[var(--cream-border)] font-bold text-sm sm:text-base rounded-2xl transition-ui cursor-pointer shadow-2xs hover:shadow-xs"
              >
                <span>See Menu</span>
                <ArrowDown className="w-4 h-4 text-[var(--espresso)]" />
              </a>
            </div>

            {/* Hours if configured */}
            {SITE_CONFIG.hours?.timing ? (
              <div className="mt-4 flex items-center gap-2 text-xs text-[var(--espresso-muted)]">
                <Clock className="w-3.5 h-3.5 text-[var(--golden)]" />
                <span>{SITE_CONFIG.hours.timing}</span>
              </div>
            ) : null}
          </div>

          {/* Right Column: Hero Food Photography */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[26px] overflow-hidden border border-[var(--cream-border)] shadow-[var(--shadow-literal-4)] bg-[var(--cream-card)]">
              <ImageWithPlaceholder
                src={heroImage.path}
                alt={heroImage.alt}
                aspectRatio="4:3"
                className="w-full object-cover"
                itemTitle="Fresh Dumplings"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
