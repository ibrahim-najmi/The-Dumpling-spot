import React from 'react';
import { ShoppingBag, MessageCircle, ChevronUp } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const StickyCartBar: React.FC = () => {
  const { totalItems, totalAmount, setIsCartDrawerOpen } = useCart();

  if (totalItems === 0) return null;

  return (
    <aside
      className="sticky-cart-bar fixed bottom-0 inset-x-0 z-40 p-3 sm:p-4 pointer-events-none transition-ui duration-300"
      aria-label="Active order bar"
    >
      <div className="max-w-xl mx-auto pointer-events-auto">
        {/* Subtle Glassmorphic Bottom Cart Bar */}
        <button
          onClick={() => setIsCartDrawerOpen(true)}
          className="w-full glass-cart-panel text-[var(--espresso)] rounded-[24px] p-3 sm:p-4 border border-[var(--cream-border)] flex items-center justify-between gap-3 active:scale-[0.99] transition-ui hover:border-[var(--golden)] cursor-pointer"
          aria-label={`Cart with ${totalItems} items totaling Rs ${totalAmount.toLocaleString()}. Click to review and order.`}
        >
          {/* Left: Clay Shopping Bag Icon & Items count */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[14px] bg-[var(--golden)] text-[var(--espresso)] flex items-center justify-center font-bold text-sm shrink-0 clay-icon-badge">
              <ShoppingBag className="w-5 h-5 text-[var(--espresso)]" />
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-bold flex items-center gap-1.5 text-[var(--espresso)]">
                <span className="num-value">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </span>
                <span className="text-[var(--golden)] font-black">·</span>
                <span className="price-value text-[var(--espresso)]">
                  Rs {totalAmount.toLocaleString()}
                </span>
              </div>
              <span className="text-[11px] text-[var(--espresso-muted)] hidden xs:inline">
                Tap to view items & set drop-off area
              </span>
            </div>
          </div>

          {/* Right: Clay Order on WhatsApp CTA */}
          <div className="flex items-center gap-2 bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black clay-cta-button transition-ui shrink-0">
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Order on WhatsApp</span>
            <ChevronUp className="w-3.5 h-3.5 stroke-[2.5]" />
          </div>
        </button>
      </div>
    </aside>
  );
};
