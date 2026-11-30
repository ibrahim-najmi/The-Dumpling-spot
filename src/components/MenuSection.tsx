import React, { useState, useEffect, useRef } from 'react';
import { Snowflake, Sparkles, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ProductCard } from './ProductCard';
import { Mascot } from './Mascot';
import { useRouter } from '../router';

type CategoryKey = 'steamed' | 'panfried' | 'gravy';

interface CategoryTab {
  id: string;
  label: string;
  count: number;
  isLink?: boolean;
}

export const MenuSection: React.FC = () => {
  const { navigate } = useRouter();
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('steamed');
  const tabListRef = useRef<HTMLDivElement>(null);
  const sectionRefs = {
    steamed: useRef<HTMLDivElement>(null),
    panfried: useRef<HTMLDivElement>(null),
    gravy: useRef<HTMLDivElement>(null),
  };

  const steamedItems = SITE_CONFIG.menu.filter((item) => item.category === 'steamed');
  const panfriedItems = SITE_CONFIG.menu.filter((item) => item.category === 'panfried');
  const gravyItems = SITE_CONFIG.menu.filter((item) => item.category === 'gravy');
  const frozenCount = SITE_CONFIG.menu.filter((item) => item.frozen !== false).length;

  const categories: CategoryTab[] = [
    { id: 'steamed', label: 'Steamed', count: steamedItems.length },
    { id: 'panfried', label: 'Pan-Fried', count: panfriedItems.length },
    { id: 'gravy', label: 'Gravy', count: gravyItems.length },
    { id: 'frozen', label: 'Frozen', count: frozenCount, isLink: true },
  ];

  // Scroll spy effect to highlight current tab
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      const sections: CategoryKey[] = ['gravy', 'panfried', 'steamed'];
      for (const cat of sections) {
        const el = sectionRefs[cat].current;
        if (el && el.offsetTop <= scrollPosition) {
          setActiveCategory(cat);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    tabListRef.current
      ?.querySelector<HTMLElement>(`[data-category-tab="${activeCategory}"]`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  }, [activeCategory]);

  const handleTabClick = (cat: CategoryTab, e: React.MouseEvent) => {
    if (cat.isLink) {
      navigate('/frozen-dumplings/', e);
      return;
    }
    setActiveCategory(cat.id as CategoryKey);
    const el = sectionRefs[cat.id as CategoryKey]?.current;
    if (el) {
      const yOffset = -120;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="menu" className="pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Menu Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-4 border-b border-[var(--cream-border)]">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--coral)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ready-to-Eat Menu</span>
            </div>
            <h2 className="section-headline font-serif font-black text-[var(--espresso)] mt-1">
              Pick Your Dumplings
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--espresso-muted)] max-w-md">
            Prepared to order in 6 or 12 pcs.
          </p>
        </div>

        {/* Sticky Category Tabs Bar */}
        <div className="sticky top-16 md:top-20 z-30 bg-[var(--cream)]/95 backdrop-blur-md py-2.5 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-[var(--cream-border)]">
          <div ref={tabListRef} className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth">
            {categories.map((cat) => {
              const isActive = !cat.isLink && activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  data-category-tab={cat.isLink ? undefined : cat.id}
                  onClick={(e) => handleTabClick(cat, e)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-ui whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--espresso)] text-[var(--cream)] shadow-sm'
                      : cat.isLink
                      ? 'bg-[var(--cream-card)] text-[var(--espresso)] hover:bg-[var(--cream-surface)] border border-[var(--golden)]/50'
                      : 'bg-[var(--cream-card)] text-[var(--espresso)] hover:bg-[var(--cream-surface)] border border-[var(--cream-border)]'
                  }`}
                >
                  {cat.isLink && <Snowflake className="w-3.5 h-3.5 text-[var(--coral)]" />}
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] num-value px-1.5 py-0.2 rounded ${
                      isActive
                        ? 'bg-[var(--golden)] text-[var(--espresso)]'
                        : 'bg-[var(--cream)] text-[var(--espresso-muted)]'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. STEAMED DUMPLINGS SECTION */}
        <div ref={sectionRefs.steamed} className="scroll-mt-32 mb-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--espresso)]">
              Steamed Dumplings <span className="text-sm font-sans font-normal text-[var(--espresso-muted)]">· {steamedItems.length} items</span>
            </h3>
            <span className="text-xs text-[var(--espresso-muted)] font-medium">Delicate & Pillowy</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {steamedItems.map((item, index) => (
              <ProductCard key={item.id} item={item} priority={index < 3} />
            ))}
          </div>
        </div>

        {/* 2. PAN-FRIED DUMPLINGS SECTION */}
        <div ref={sectionRefs.panfried} className="scroll-mt-32 mb-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--espresso)]">
              Pan-Fried Dumplings <span className="text-sm font-sans font-normal text-[var(--espresso-muted)]">· {panfriedItems.length} items</span>
            </h3>
            <span className="text-xs text-[var(--espresso-muted)] font-medium">Golden & Crispy Skirt</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {panfriedItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* 3. GRAVY DUMPLINGS SECTION */}
        <div ref={sectionRefs.gravy} className="scroll-mt-32 mb-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--espresso)]">
              Gravy Dumplings <span className="text-sm font-sans font-normal text-[var(--espresso-muted)]">· {gravyItems.length} item</span>
            </h3>
            <span className="text-xs text-[var(--espresso-muted)] font-medium">Sweet & Spicy Glaze</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {gravyItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* 4. FROZEN DUMPLINGS BANNER (Inviting customers to dedicated /frozen-dumplings/ page) */}
        <div className="mt-8 bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[26px] p-6 sm:p-8 shadow-[var(--shadow-literal-1)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[var(--cream-card)] border border-[var(--cream-border)] flex items-center justify-center shrink-0">
                <Snowflake className="w-7 h-7 text-[var(--golden)]" />
              </div>
              <div>
                <span className="text-xs font-bold text-[var(--coral)] block mb-1">
                  Ready to Cook at Home
                </span>
                <h3 className="font-serif font-black text-xl sm:text-2xl text-[var(--espresso)]">
                  Frozen Dumplings Available
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[var(--espresso-muted)] max-w-lg leading-relaxed">
                  Same menu. Delivered frozen across Karachi for easy home cooking whenever you want.
                </p>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col items-center md:items-end justify-center">
              <a
                href="/frozen-dumplings/"
                onClick={(e) => navigate('/frozen-dumplings/', e)}
                className="w-full sm:w-auto px-6 py-3.5 bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] font-bold text-sm rounded-xl clay-cta-button active:scale-95 transition-ui flex items-center justify-center gap-2 cursor-pointer text-center"
              >
                <span>View Frozen Dumplings Menu</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
