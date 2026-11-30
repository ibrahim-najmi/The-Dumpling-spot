import React from 'react';
import { Flame, Bike, Zap, Wallet } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const trustItems = [
    {
      icon: Flame,
      title: 'Made to order',
      desc: 'Steamed & pan-fried upon confirmation',
    },
    {
      icon: Bike,
      title: 'Delivery all over Karachi',
      desc: 'Delivery all over Karachi',
    },
    {
      icon: Zap,
      title: 'Order in 60 seconds',
      desc: 'Pick your dumplings & send on WhatsApp',
    },
    {
      icon: Wallet,
      title: 'Pay your way',
      desc: 'Confirm on WhatsApp as per your convenience',
    },
  ];

  return (
    <section className="bg-[var(--cream-card)] border-b border-[var(--cream-border)] py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-[13px] bg-[var(--cream)] flex items-center justify-center shrink-0 text-[var(--espresso)] clay-icon-badge">
                  <Icon className="w-4 h-4 text-[var(--golden)]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[var(--espresso)] leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-[var(--espresso-muted)] mt-0.5 leading-snug">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
