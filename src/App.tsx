/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { useRouter, normalizePath } from './router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { StickyCartBar } from './components/StickyCartBar';
import { useCart } from './context/CartContext';
import { useScrollReveal } from './hooks/useScrollReveal';
import { ErrorBoundary } from './components/ErrorBoundary';

// Pages
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { FrozenPage } from './pages/FrozenPage';
import { DeliveryFaqPage } from './pages/DeliveryFaqPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

import {
  SITE_CONFIG,
  isFrozenPageLive,
  isDeliveryFaqPageLive,
  isAboutPageLive,
} from './config/siteConfig';

export default function App() {
  const { currentPath, navigationKey, navigate } = useRouter();
  const normalized = normalizePath(currentPath);
  useScrollReveal(normalized);

  // Synchronize document.title & meta description on route changes
  useEffect(() => {
    let title = 'The Dumpling Spot | Dumplings Delivery in Karachi';
    let desc =
      'Order ready-to-eat steamed & pan-fried dumplings in Karachi. Pick 6 or 12 pcs, confirm on WhatsApp. Delivery all over Karachi.';

    if (normalized === '/menu/') {
      title = 'Menu & Prices | The Dumpling Spot, Dumplings in Karachi';
      desc =
        'Complete menu with prices for steamed dumplings, pan-fried dumplings and gravy dumplings in Karachi. 6 & 12 pcs packs. Order on WhatsApp.';
    } else if (normalized === '/frozen-dumplings/' && isFrozenPageLive()) {
      title = 'Frozen Dumplings in Karachi | Prices & Online Order | The Dumpling Spot';
      desc =
        'Frozen dumplings menu and prices from The Dumpling Spot. Order on WhatsApp, delivery all over Karachi.';
    } else if (normalized === '/delivery-faq/' && isDeliveryFaqPageLive()) {
      title = 'Delivery & FAQs | The Dumpling Spot Karachi';
      desc =
        'Delivery coverage all over Karachi, ordering process, payment convenience, and frequently asked questions for The Dumpling Spot.';
    } else if (normalized === '/about/' && isAboutPageLive()) {
      title = 'About The Dumpling Spot | Dumplings in Karachi';
      desc =
        'Learn about The Dumpling Spot, delivering ready-to-eat dumplings across Karachi.';
    } else if (normalized !== '/') {
      title = 'Page Not Found | The Dumpling Spot';
      desc = 'The requested page was not found.';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', desc);
    }

    // Dynamic canonical tag synchronization
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    const domainPrefix = SITE_CONFIG.DOMAIN ? SITE_CONFIG.DOMAIN.replace(/\/$/, '') : '';
    canonical.setAttribute('href', `${domainPrefix}${normalized}`);
  }, [normalized]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const hash = window.location.hash;
      const section = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [navigationKey]);

  // Route selector
  const renderCurrentPage = () => {
    switch (normalized) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/menu/':
        return <MenuPage />;
      case '/frozen-dumplings/':
        return isFrozenPageLive() ? (
          <FrozenPage onNavigate={navigate} />
        ) : (
          <NotFoundPage onNavigate={navigate} />
        );
      case '/delivery-faq/':
        return isDeliveryFaqPageLive() ? (
          <DeliveryFaqPage onNavigate={navigate} />
        ) : (
          <NotFoundPage onNavigate={navigate} />
        );
      case '/about/':
        return isAboutPageLive() ? (
          <AboutPage onNavigate={navigate} />
        ) : (
          <NotFoundPage onNavigate={navigate} />
        );
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <CartProvider>
      <RouteEffects currentPath={navigationKey} />
      <div className="min-h-svh flex flex-col bg-[var(--cream)] text-[var(--espresso)] selection:bg-[var(--golden)] selection:text-[var(--espresso)]">
        {/* Top Header with live page navigation */}
        <Header currentPath={normalized} onNavigate={navigate} />

        {/* Dynamic Route Content */}
        <main className="app-main flex-1">{renderCurrentPage()}</main>

        {/* Global Footer */}
        <Footer />

        {/* Product Customization Modal (Bottom sheet on mobile) */}
        <ErrorBoundary>
          <ProductModal />
        </ErrorBoundary>

        {/* Slide-out Cart Drawer with WhatsApp Order Summary */}
        <ErrorBoundary>
          <CartDrawer />
        </ErrorBoundary>

        {/* Sticky Floating Bottom Cart Bar (active when items in cart) */}
        <StickyCartBar />
      </div>
    </CartProvider>
  );
}

const RouteEffects: React.FC<{ currentPath: string }> = ({ currentPath }) => {
  const { setIsCartDrawerOpen, setSelectedModalItem, totalItems } = useCart();

  useEffect(() => {
    setIsCartDrawerOpen(false);
    setSelectedModalItem(null);
  }, [currentPath]);

  useEffect(() => {
    document.querySelector('main')?.setAttribute('data-cart-bar-visible', String(totalItems > 0));
  }, [totalItems]);

  return null;
};
