import React, { useEffect, useState } from 'react';
import { ShoppingBag, MessageCircle, MapPin, Phone, Menu, X } from 'lucide-react';
import { Logo } from './Mascot';
import { useCart } from '../context/CartContext';
import { SITE_CONFIG, isFrozenPageLive, isDeliveryFaqPageLive, isAboutPageLive } from '../config/siteConfig';
import { normalizePath } from '../router';
import { useRouter } from '../router';

interface HeaderProps {
  currentPath?: string;
  onNavigate?: (path: string, e?: React.MouseEvent) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath = '/', onNavigate }) => {
  const { totalItems, setIsCartDrawerOpen, getWhatsAppOrderUrl } = useCart();
  const { navigationKey } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const orderUrl = getWhatsAppOrderUrl();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/menu/', label: 'Menu' },
    ...(isFrozenPageLive() ? [{ href: '/frozen-dumplings/', label: 'Frozen' }] : []),
    ...(isDeliveryFaqPageLive() ? [{ href: '/delivery-faq/', label: 'Delivery & FAQ' }] : []),
    ...(isAboutPageLive() ? [{ href: '/about/', label: 'About' }] : []),
  ];

  const handleLinkClick = (href: string, e: React.MouseEvent) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(href, e);
    }
  };

  const activePath = normalizePath(currentPath);
  useEffect(() => setMobileMenuOpen(false), [navigationKey]);

  return (
    <header className="glass-header sticky top-0 z-40 transition-ui">
      {/* Top micro-announcement banner */}
      <div className="bg-[var(--espresso)] text-[var(--cream)] px-4 py-1.5 text-xs text-center flex items-center justify-center gap-2 font-medium">
        <MapPin className="w-3.5 h-3.5 text-[var(--golden)] shrink-0" aria-hidden="true" />
        <span className="truncate">Delivery all over Karachi</span>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Wordmark & Mascot Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick('/', e)}
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--espresso)] rounded-lg p-1 -ml-1 transition-opacity hover:opacity-90 shrink-0"
          aria-label="The Dumpling Spot Home"
        >
          <Logo />
        </a>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--espresso)]" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activePath === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(link.href, e)}
                className={`transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[var(--espresso)] font-bold border-b-2 border-[var(--golden)] pb-0.5'
                    : 'text-[var(--espresso-muted)] hover:text-[var(--golden)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Actions (Phone, Cart Icon, Primary WhatsApp CTA) */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Phone call quick link */}
          {SITE_CONFIG.whatsapp?.number && SITE_CONFIG.whatsapp?.displayPhone && <a
            href={`tel:${SITE_CONFIG.whatsapp.number}`}
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-[var(--espresso)] hover:text-[var(--golden)] px-2.5 py-2 rounded-lg border border-[var(--cream-border)] hover:bg-[var(--cream-surface)] transition-colors whitespace-nowrap"
            title="Call The Dumpling Spot"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--espresso)]" />
            <span className="num-value">{SITE_CONFIG.whatsapp.displayPhone}</span>
          </a>}

          {/* Cart Icon Button */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="relative min-h-11 min-w-11 p-2 sm:px-3.5 sm:py-2 flex items-center justify-center sm:justify-start gap-2 rounded-xl bg-[var(--cream-card)] border border-[var(--cream-border)] text-[var(--espresso)] hover:bg-[var(--cream-surface)] active:scale-95 transition-ui shadow-2xs cursor-pointer"
            aria-label={`View cart, ${totalItems} items`}
          >
            <ShoppingBag className="w-5 h-5 text-[var(--espresso)]" />
            <span className="hidden sm:inline text-xs font-bold num-value">
              {totalItems > 0 ? `${totalItems} ${totalItems === 1 ? 'item' : 'items'}` : 'Cart'}
            </span>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 sm:static sm:top-auto sm:right-auto bg-[var(--coral)] text-white text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center num-value clay-icon-badge shadow-xs">
                {totalItems}
              </span>
            )}
          </button>

          {/* Primary Action Button: Order on WhatsApp */}
          {orderUrl && (
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order on WhatsApp"
            className="min-h-11 min-w-11 flex items-center justify-center gap-2 px-2 sm:px-4 py-2 sm:py-2.5 bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] font-bold text-xs sm:text-sm rounded-xl clay-cta-button active:scale-95 transition-ui whitespace-nowrap cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[var(--espresso)] fill-current" />
            <span className="hidden min-[381px]:inline">Order on WhatsApp</span>
          </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden min-h-11 min-w-11 flex items-center justify-center rounded-xl border border-[var(--cream-border)] bg-[var(--cream-card)] text-[var(--espresso)] transition-colors hover:bg-[var(--cream-surface)]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--cream-border)] bg-[var(--cream)] px-4 py-3 shadow-sm">
          <nav className="grid grid-cols-2 gap-2 text-sm font-semibold" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(link.href, e)}
                aria-current={activePath === link.href ? 'page' : undefined}
                className={`min-h-11 flex items-center rounded-lg px-3 transition-colors ${activePath === link.href ? 'bg-[var(--cream-surface)] text-[var(--espresso)]' : 'text-[var(--espresso-muted)] hover:bg-[var(--cream-surface)]'}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {SITE_CONFIG.whatsapp?.number && SITE_CONFIG.whatsapp?.displayPhone && <a href={`tel:${SITE_CONFIG.whatsapp.number}`} className="min-h-11 flex items-center justify-center gap-2 rounded-lg border border-[var(--cream-border)] px-3 text-xs font-semibold text-[var(--espresso)]">
              <Phone className="h-4 w-4" />
              <span>{SITE_CONFIG.whatsapp.displayPhone}</span>
            </a>}
            {orderUrl && <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="min-h-11 flex items-center justify-center gap-2 rounded-lg bg-[var(--golden)] px-3 text-xs font-bold text-[var(--espresso)]">
              <MessageCircle className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </a>}
          </div>
        </div>
      )}
    </header>
  );
};
