import React from 'react';
import { ShoppingBag, MessageSquare, Flame } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      icon: ShoppingBag,
      title: 'Pick your dumplings',
      desc: 'Browse our steamed, pan-fried, or gravy dumplings. Choose 6 or 12 pieces per pack.',
    },
    {
      num: '02',
      icon: MessageSquare,
      title: 'Send on WhatsApp',
      desc: 'One tap compiles your itemized order, name, and address directly into WhatsApp.',
    },
    {
      num: '03',
      icon: Flame,
      title: 'Garam garam delivery at your door',
      desc: 'Steamed or pan-fried fresh upon confirmation, dispatched quickly to any Karachi area.',
    },
  ];

  return (
    <section id="how-it-works" className="py-12 md:py-16 bg-[var(--cream-card)] border-t border-b border-[var(--cream-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-[var(--coral)]">
            Simple 3-Step Process
          </span>
          <h2 className="section-headline font-serif font-black text-[var(--espresso)] mt-1.5">
            How It Works
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--espresso-muted)]">
            No complicated account registrations or buggy checkout apps. Order like you're texting a friend.
          </p>
        </div>

        {/* Bento Card Grid with 24px radius, soft warm shadows, and clay icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative bg-[var(--cream)] border border-[var(--cream-border)] rounded-[24px] p-6 sm:p-7 shadow-[var(--shadow-literal-1)] hover:shadow-[var(--shadow-literal-5)] transition-ui flex flex-col justify-between"
              >
                <div>
                  {/* Step numerical index & Clay icon badge */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-serif font-black text-2xl sm:text-3xl text-[var(--golden)]">
                      {step.num}
                    </span>
                    <div className="w-11 h-11 rounded-[15px] bg-[var(--cream-card)] flex items-center justify-center text-[var(--espresso)] clay-icon-badge">
                      <Icon className="w-5 h-5 text-[var(--golden)]" />
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-[var(--espresso)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed">
                    {step.desc}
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
