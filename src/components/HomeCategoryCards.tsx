import React from 'react';
import { ArrowRight, Snowflake } from 'lucide-react';
import { SITE_CONFIG, getMinFrozenPrice } from '../config/siteConfig';
import { ImageWithPlaceholder } from './Mascot';

interface HomeCategoryCardsProps {
  onNavigate?: (path: string, e?: React.MouseEvent) => void;
}

export const HomeCategoryCards: React.FC<HomeCategoryCardsProps> = ({ onNavigate }) => {
  const handleNav = (path: string, e: React.MouseEvent) => {
    if (onNavigate) {
      onNavigate(path, e);
    }
  };

  // Dynamically calculate "from Rs X" for each category from MENU
  const steamedPrices = SITE_CONFIG.menu
    .filter((i) => i.category === 'steamed')
    .map((i) => (i.price6 !== undefined ? i.price6 : i.price12));
  const minSteamed = steamedPrices.length > 0 ? Math.min(...steamedPrices) : 400;

  const panfriedPrices = SITE_CONFIG.menu
    .filter((i) => i.category === 'panfried')
    .map((i) => (i.price6 !== undefined ? i.price6 : i.price12));
  const minPanfried = panfriedPrices.length > 0 ? Math.min(...panfriedPrices) : 450;

  const gravyPrices = SITE_CONFIG.menu
    .filter((i) => i.category === 'gravy')
    .map((i) => (i.price6 !== undefined ? i.price6 : i.price12));
  const minGravy = gravyPrices.length > 0 ? Math.min(...gravyPrices) : 1000;

  const minFrozen = getMinFrozenPrice();

  return (
    <section className="py-10 md:py-14" aria-label="Dumpling Categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs font-bold text-[var(--coral)]">
              Explore Our Dumplings
            </span>
            <h2 className="section-headline font-serif font-black text-[var(--espresso)] mt-1">
              Dumpling Categories
            </h2>
          </div>
          <a
            href="/menu/"
            onClick={(e) => handleNav('/menu/', e)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--espresso)] hover:text-[var(--golden)] transition-colors"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Steamed */}
          <div
            onClick={(e) => handleNav('/menu/', e)}
            className="group bg-[var(--cream-card)] border border-[var(--cream-border)] hover:border-[var(--golden)] rounded-[24px] p-5 flex flex-col justify-between shadow-[var(--shadow-literal-1)] hover:shadow-[var(--shadow-literal-5)] transition-ui cursor-pointer"
          >
            <div>
              <div className="w-full h-36 rounded-2xl overflow-hidden mb-4 border border-[var(--cream-border)]">
                <ImageWithPlaceholder
                  src={SITE_CONFIG.images.steamed_heavenly?.path}
                  alt="Steamed Dumplings"
                  aspectRatio="1:1"
                  itemTitle="Steamed Dumplings"
                  className="w-full h-full object-cover group-hover:translate-y-[-2px] transition-transform duration-300"
                />
              </div>
              <h3 className="font-serif font-bold text-lg text-[var(--espresso)]">
                Steamed Dumplings
              </h3>
              <p className="text-xs text-[var(--espresso-muted)] mt-1">
                Soft dumplings with seasoned chicken, corn, or cheesy fillings.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--cream-border)]/70 flex items-center justify-between">
              <div>
                <span className="currency-label text-[10px] text-[var(--espresso-muted)] block">STARTING FROM</span>
                <span className="price-value text-base text-[var(--espresso)]">
                  from Rs {minSteamed.toLocaleString()}
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[var(--cream)] group-hover:bg-[var(--golden)] flex items-center justify-center text-[var(--espresso)] transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Card 2: Pan-Fried */}
          <div
            onClick={(e) => handleNav('/menu/', e)}
            className="group bg-[var(--cream-card)] border border-[var(--cream-border)] hover:border-[var(--golden)] rounded-[24px] p-5 flex flex-col justify-between shadow-[var(--shadow-literal-1)] hover:shadow-[var(--shadow-literal-5)] transition-ui cursor-pointer"
          >
            <div>
              <div className="w-full h-36 rounded-2xl overflow-hidden mb-4 border border-[var(--cream-border)]">
                <ImageWithPlaceholder
                  src={SITE_CONFIG.images.panfried_heavenly?.path}
                  alt="Pan-Fried Dumplings"
                  aspectRatio="1:1"
                  itemTitle="Pan-Fried Dumplings"
                  className="w-full h-full object-cover group-hover:translate-y-[-2px] transition-transform duration-300"
                />
              </div>
              <h3 className="font-serif font-bold text-lg text-[var(--espresso)]">
                Pan-Fried Dumplings
              </h3>
              <p className="text-xs text-[var(--espresso-muted)] mt-1">
                Golden-brown crispy base with chicken, corn, and cheese options.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--cream-border)]/70 flex items-center justify-between">
              <div>
                <span className="currency-label text-[10px] text-[var(--espresso-muted)] block">STARTING FROM</span>
                <span className="price-value text-base text-[var(--espresso)]">
                  from Rs {minPanfried.toLocaleString()}
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[var(--cream)] group-hover:bg-[var(--golden)] flex items-center justify-center text-[var(--espresso)] transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Card 3: Gravy Dumplings */}
          <div
            onClick={(e) => handleNav('/menu/', e)}
            className="group bg-[var(--cream-card)] border border-[var(--cream-border)] hover:border-[var(--golden)] rounded-[24px] p-5 flex flex-col justify-between shadow-[var(--shadow-literal-1)] hover:shadow-[var(--shadow-literal-5)] transition-ui cursor-pointer"
          >
            <div>
              <div className="w-full h-36 rounded-2xl overflow-hidden mb-4 border border-[var(--cream-border)]">
                <ImageWithPlaceholder
                  src={SITE_CONFIG.images.honey_chilli?.path}
                  alt="Honey Chilli Chicken Dumplings"
                  aspectRatio="1:1"
                  itemTitle="Honey Chilli Dumplings"
                  className="w-full h-full object-cover group-hover:translate-y-[-2px] transition-transform duration-300"
                />
              </div>
              <h3 className="font-serif font-bold text-lg text-[var(--espresso)]">
                Gravy Dumplings
              </h3>
              <p className="text-xs text-[var(--espresso-muted)] mt-1">
                Served with rich sauce coating, available in full 12 pcs portion.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--cream-border)]/70 flex items-center justify-between">
              <div>
                <span className="currency-label text-[10px] text-[var(--espresso-muted)] block">STARTING FROM</span>
                <span className="price-value text-base text-[var(--espresso)]">
                  from Rs {minGravy.toLocaleString()}
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[var(--cream)] group-hover:bg-[var(--golden)] flex items-center justify-center text-[var(--espresso)] transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Card 4: Frozen Dumplings */}
          <div
            onClick={(e) => handleNav('/frozen-dumplings/', e)}
            className="group bg-[var(--cream-card)] border border-[var(--cream-border)] hover:border-[var(--golden)] rounded-[24px] p-5 flex flex-col justify-between shadow-[var(--shadow-literal-1)] hover:shadow-[var(--shadow-literal-5)] transition-ui cursor-pointer"
          >
            <div>
              <div className="w-full h-36 rounded-2xl bg-[var(--cream-card)] flex flex-col items-center justify-center mb-4 border border-[var(--cream-border)] group-hover:bg-[var(--color-literal-fff3e0)] transition-colors">
                <div className="w-12 h-12 rounded-full bg-[var(--cream)] border border-[var(--cream-border)] flex items-center justify-center mb-1">
                  <Snowflake className="w-6 h-6 text-[var(--golden)]" />
                </div>
                <span className="text-[11px] font-bold text-[var(--coral)] bg-[var(--color-literal-fff2f0)] px-2 py-0.5 rounded-md border border-[var(--coral)]/20 mt-1">
                  Rs 100 Off / pack
                </span>
              </div>
              <h3 className="font-serif font-bold text-lg text-[var(--espresso)]">
                Frozen Dumplings
              </h3>
              <p className="text-xs text-[var(--espresso-muted)] mt-1">
                Same menu. Ready to cook at home.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--cream-border)]/70 flex items-center justify-between">
              <div>
                <span className="currency-label text-[10px] text-[var(--espresso-muted)] block">STARTING FROM</span>
                <span className="price-value text-base text-[var(--espresso)]">
                  from Rs {minFrozen.toLocaleString()}
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[var(--cream)] group-hover:bg-[var(--golden)] flex items-center justify-center text-[var(--espresso)] transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
