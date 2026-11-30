import React from 'react';
import { Star, Quote } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export const Testimonials: React.FC = () => {
  const testimonials = SITE_CONFIG.TESTIMONIALS;

  // Strict requirement: If empty array, hide the whole section
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 bg-[var(--cream-card)] border-t border-b border-[var(--cream-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs font-bold text-[var(--coral)]">
              From Our Karachi Foodies
            </span>
            <h2 className="section-headline font-serif font-black text-[var(--espresso)] mt-1">
              Customer Love
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--espresso-muted)]">
            Verified orders delivered hot across Karachi neighborhoods.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[var(--cream)] border border-[var(--cream-border)] rounded-[24px] p-6 sm:p-7 flex flex-col justify-between shadow-[var(--shadow-literal-1)] hover:shadow-[var(--shadow-literal-5)] transition-ui"
            >
              <div>
                {/* Rating stars & Quote Icon */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[var(--golden)] text-[var(--golden)]" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[var(--espresso-muted)]/40" />
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-[var(--espresso)] leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author & Area info */}
              <div className="mt-4 pt-3 border-t border-[var(--cream-border)] flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--espresso)]">{t.author}</span>
                <span className="text-[var(--espresso-muted)] font-medium">{t.area}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
