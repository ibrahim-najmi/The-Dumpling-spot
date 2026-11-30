import React from 'react';
import { MenuSection } from '../components/MenuSection';
import { Sparkles, Bike } from 'lucide-react';

export const MenuPage: React.FC = () => {
  return (
    <div className="py-4 sm:py-6">
      {/* Menu Header with Exact H1 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[26px] p-6 sm:p-8 shadow-[var(--shadow-literal-1)]">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--coral)] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Order Online</span>
          </div>

          <h1 className="hero-headline font-serif font-black text-[var(--espresso)] tracking-tight">
            Dumplings Menu with Prices
          </h1>

          <p className="mt-3 text-sm sm:text-base text-[var(--espresso-muted)] max-w-2xl leading-relaxed">
            Choose your favorites in 6 or 12 pieces pack sizes. All prices in PKR. Add items to your cart and send your complete order directly to WhatsApp.
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs text-[var(--espresso-muted)] font-medium">
            <Bike className="w-4 h-4 text-[var(--golden)] shrink-0" />
            <span>Delivery all over Karachi. Payment is confirmed on WhatsApp.</span>
          </div>
        </div>
      </div>

      {/* Complete Interactive Menu Section */}
      <MenuSection />
    </div>
  );
};
