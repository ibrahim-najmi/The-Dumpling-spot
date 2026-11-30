import React from 'react';
import { Flame, Bike, MessageCircle, Wallet } from 'lucide-react';

export const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-bold text-[var(--coral)]">
            About Our Service
          </span>
          <h2 className="section-headline font-serif font-black text-[var(--espresso)] mt-1">
            Why The Dumpling Spot
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--espresso-muted)]">
            Dumplings delivered directly to your doorstep all over Karachi.
          </p>
        </div>

        {/* Bento Grid: 4 honest points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Bento Item 1: Wide Card */}
          <div className="md:col-span-2 bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-6 sm:p-7 flex flex-col justify-between shadow-[var(--shadow-literal-6)] hover:shadow-[var(--shadow-literal-7)] transition-ui">
            <div>
              <div className="w-12 h-12 rounded-[16px] bg-[var(--cream)] flex items-center justify-center text-[var(--espresso)] mb-5 clay-icon-badge">
                <Flame className="w-6 h-6 text-[var(--golden)]" />
              </div>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--espresso)] mb-2 leading-snug">
                Made to order
              </h3>
              <p className="text-sm text-[var(--espresso-muted)] leading-relaxed max-w-xl">
                Every order is steamed or pan-fried upon confirmation.
              </p>
            </div>
          </div>

          {/* Bento Item 2: Compact Card */}
          <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-6 sm:p-7 flex flex-col justify-between shadow-[var(--shadow-literal-6)] hover:shadow-[var(--shadow-literal-7)] transition-ui">
            <div>
              <div className="w-12 h-12 rounded-[16px] bg-[var(--cream)] flex items-center justify-center text-[var(--espresso)] mb-5 clay-icon-badge">
                <Bike className="w-6 h-6 text-[var(--golden)]" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[var(--espresso)] mb-2 leading-snug">
                Delivery all over Karachi
              </h3>
              <p className="text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed">
                Direct delivery to your doorstep anywhere in Karachi.
              </p>
            </div>
          </div>

          {/* Bento Item 3: Compact Card */}
          <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-6 sm:p-7 flex flex-col justify-between shadow-[var(--shadow-literal-6)] hover:shadow-[var(--shadow-literal-7)] transition-ui">
            <div>
              <div className="w-12 h-12 rounded-[16px] bg-[var(--cream)] flex items-center justify-center text-[var(--espresso)] mb-5 clay-icon-badge">
                <MessageCircle className="w-6 h-6 text-[var(--golden)]" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[var(--espresso)] mb-2 leading-snug">
                Order in 60 seconds
              </h3>
              <p className="text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed">
                Pick your items, review your cart, and send directly to WhatsApp.
              </p>
            </div>
          </div>

          {/* Bento Item 4: Wide Card */}
          <div className="md:col-span-2 bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[24px] p-6 sm:p-7 flex flex-col justify-between shadow-[var(--shadow-literal-6)] hover:shadow-[var(--shadow-literal-7)] transition-ui">
            <div>
              <div className="w-12 h-12 rounded-[16px] bg-[var(--cream)] flex items-center justify-center text-[var(--espresso)] mb-5 clay-icon-badge">
                <Wallet className="w-6 h-6 text-[var(--golden)]" />
              </div>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--espresso)] mb-2 leading-snug">
                Pay as per your convenience
              </h3>
              <p className="text-sm text-[var(--espresso-muted)] leading-relaxed max-w-xl">
                Confirm on WhatsApp with Cash on Delivery (COD), Bank Transfer, Easypaisa, or JazzCash.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
