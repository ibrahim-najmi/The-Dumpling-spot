import React from 'react';
import { SITE_CONFIG, isAboutPageLive } from '../config/siteConfig';
import { NotFoundPage } from './NotFoundPage';
import { Sparkles, Bike, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface AboutPageProps {
  onNavigate?: (path: string, e?: React.MouseEvent) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { getGeneralWhatsAppUrl } = useCart();
  if (!isAboutPageLive()) {
    return <NotFoundPage onNavigate={onNavigate} />;
  }
  const contactUrl = getGeneralWhatsAppUrl();

  return (
    <div className="py-6 sm:py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[26px] p-6 sm:p-10 shadow-xs">
          <h1 className="hero-headline font-serif font-black text-[var(--espresso)] tracking-tight">
            <span className="block text-xs font-bold text-[var(--coral)] mb-2">
              <Sparkles className="inline w-3.5 h-3.5 mr-1" />
              Our Story
            </span>
            <span className="block">About The Dumpling Spot</span>
          </h1>

          <div className="mt-6 text-sm sm:text-base text-[var(--espresso)] leading-relaxed whitespace-pre-line space-y-4 font-normal">
            {SITE_CONFIG.ABOUT_TEXT}
          </div>

          <div className="mt-8 pt-6 border-t border-[var(--cream-border)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[var(--espresso-muted)]">
              <Bike className="w-4 h-4 text-[var(--golden)]" />
              <span>Delivering all over Karachi</span>
            </div>

            {contactUrl && <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] font-bold text-xs sm:text-sm rounded-xl clay-cta-button flex items-center gap-2 transition-ui"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Contact on WhatsApp</span>
            </a>}
          </div>
        </div>
      </div>
    </div>
  );
};
