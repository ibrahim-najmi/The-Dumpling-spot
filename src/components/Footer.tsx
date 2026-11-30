import React from 'react';
import { MessageCircle, Phone, Instagram, ExternalLink } from 'lucide-react';
import { SITE_CONFIG, isFrozenPageLive, isDeliveryFaqPageLive, isAboutPageLive } from '../config/siteConfig';
import { Logo } from './Mascot';
import { useCart } from '../context/CartContext';
import { useRouter } from '../router';

export const Footer: React.FC = () => {
  const { getWhatsAppOrderUrl } = useCart();
  const { navigate } = useRouter();
  const orderUrl = getWhatsAppOrderUrl();

  const hasHours = Boolean(SITE_CONFIG.hours?.timing || SITE_CONFIG.hours?.days);
  const coverage = SITE_CONFIG.delivery?.coverage?.trim();
  const phone = SITE_CONFIG.whatsapp?.number;
  const displayPhone = SITE_CONFIG.whatsapp?.displayPhone;
  const instagramUrl = SITE_CONFIG.instagramUrl?.trim();
  const instagramHandle = SITE_CONFIG.instagramHandle?.trim();

  return (
    <footer className="border-t border-[var(--cream-border)] bg-[var(--cream-card)]">
      {/* Final Pre-Footer CTA Band */}
      <div className="bg-[var(--espresso)] text-[var(--cream)] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif font-black text-2xl sm:text-3xl lg:text-4xl text-[var(--cream)] tracking-tight">
            Craving Dumplings?
          </h2>

          <p className="mt-2 text-sm sm:text-base text-[var(--cream)]/80 max-w-lg mx-auto">
            Pick your dumplings and send your order directly on WhatsApp.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {orderUrl && <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] font-bold text-sm sm:text-base rounded-2xl clay-cta-button active:scale-95 transition-ui flex items-center gap-2.5 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Order on WhatsApp Now</span>
            </a>}
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 items-start">
          {/* Col 1: Brand & Description */}
          <div className="md:col-span-4 space-y-3">
            <Logo />
            <p className="text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed max-w-sm pt-1">
              Ready-to-eat and frozen dumplings delivering all over Karachi, Pakistan.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-bold text-[var(--espresso)]">
              Quick Links
            </h4>
            <ul className="text-xs space-y-1.5 text-[var(--espresso-muted)]">
              <li>
                <a href="/" onClick={(e) => navigate('/', e)} className="hover:text-[var(--golden)] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/menu/" onClick={(e) => navigate('/menu/', e)} className="hover:text-[var(--golden)] transition-colors">
                  Menu
                </a>
              </li>
              {isFrozenPageLive() && <li>
                <a href="/frozen-dumplings/" onClick={(e) => navigate('/frozen-dumplings/', e)} className="hover:text-[var(--golden)] transition-colors font-semibold text-[var(--espresso)]">
                  Frozen Dumplings
                </a>
              </li>}
              {isDeliveryFaqPageLive() && <li>
                <a href="/delivery-faq/" onClick={(e) => navigate('/delivery-faq/', e)} className="hover:text-[var(--golden)] transition-colors">
                  Delivery & FAQ
                </a>
              </li>}
              {isAboutPageLive() && <li>
                <a href="/about/" onClick={(e) => navigate('/about/', e)} className="hover:text-[var(--golden)] transition-colors">
                  About
                </a>
              </li>}
            </ul>
          </div>

          {/* Col 3: Hours (Only rendered if configured) & Location */}
          <div className="md:col-span-2 space-y-2">
            <h4 className="text-xs font-bold text-[var(--espresso)]">
              Delivery Area
            </h4>
            <div className="text-xs text-[var(--espresso-muted)] space-y-1">
              {coverage && <p className="font-semibold text-[var(--espresso)]">{coverage}</p>}
              {hasHours && (
                <>
                  {SITE_CONFIG.hours?.timing && <p>{SITE_CONFIG.hours.timing}</p>}
                  {SITE_CONFIG.hours?.days && <p>{SITE_CONFIG.hours.days}</p>}
                </>
              )}
            </div>
          </div>

          {/* Col 4: Contact & Socials */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-[var(--espresso)]">
              Contact
            </h4>
            <div className="flex flex-col gap-2">
              {phone && displayPhone && <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--espresso)] hover:text-[var(--golden)] transition-colors"
              >
                <Phone className="w-4 h-4 text-[var(--golden)]" />
                <span>{displayPhone}</span>
              </a>}

              {instagramUrl && instagramHandle && <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--espresso)] hover:text-[var(--golden)] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[var(--coral)]" />
                <span>{instagramHandle}</span>
              </a>}

              {/* Optional Foodpanda link (hidden if FOODPANDA_URL is empty) */}
              {SITE_CONFIG.FOODPANDA_URL && SITE_CONFIG.FOODPANDA_URL.trim() !== '' && (
                <a
                  href={SITE_CONFIG.FOODPANDA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-600 hover:text-pink-700 transition-colors pt-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Also on Foodpanda</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="mt-10 pt-6 border-t border-[var(--cream-border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--espresso-muted)]">
          <p>© {new Date().getFullYear()} The Dumpling Spot. Delivery all over Karachi.</p>
          <p className="text-[11px]">
            Confirm directly on WhatsApp
          </p>
        </div>
      </div>
    </footer>
  );
};
