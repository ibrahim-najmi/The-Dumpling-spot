import React, { useEffect, useRef } from 'react';
import { X, Trash2, Plus, Minus, MessageCircle, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SITE_CONFIG } from '../config/siteConfig';
import { Mascot } from './Mascot';
import { useRouter } from '../router';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalAmount,
    customerName,
    setCustomerName,
    deliveryAddress,
    setDeliveryAddress,
    paymentMethod,
    setPaymentMethod,
    getWhatsAppOrderUrl,
  } = useCart();
  const { navigate } = useRouter();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Escape key closes drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartDrawerOpen(false);
      }
    };
    if (isCartDrawerOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => closeButtonRef.current?.focus());
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isCartDrawerOpen, setIsCartDrawerOpen]);

  if (!isCartDrawerOpen) return null;

  const paymentOptions = SITE_CONFIG.delivery?.paymentMethods ?? [];
  const orderUrl = getWhatsAppOrderUrl();

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[var(--espresso)]/60 backdrop-blur-xs transition-opacity duration-200"
      onClick={() => setIsCartDrawerOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-heading"
    >
      {/* Drawer Container */}
      <div
        className="cart-drawer-panel w-full max-w-md min-w-0 bg-[var(--cream-card)] h-full shadow-[var(--shadow-literal-5)] flex flex-col animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[var(--cream-border)] flex items-center justify-between bg-[var(--cream)]">
          <div className="flex items-center gap-2.5">
            <h2
              id="cart-drawer-heading"
              className="font-serif font-black text-xl text-[var(--espresso)]"
            >
              Your Cart
            </h2>
            <span className="text-xs num-value font-bold px-2 py-0.5 rounded-full bg-[var(--espresso)] text-[var(--cream)]">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            onClick={() => setIsCartDrawerOpen(false)}
            className="min-h-11 min-w-11 rounded-full bg-[var(--cream-card)] hover:bg-[var(--cream-surface)] text-[var(--espresso)] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close cart drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {cart.length === 0 ? (
          /* Empty Cart State */
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 mb-4 p-2.5 rounded-full clay-mascot bg-[var(--cream-card)] flex items-center justify-center transition-transform hover:translate-y-[-2px]">
              <Mascot size="100%" mood="sad" />
            </div>
            <h3 className="font-serif font-black text-xl text-[var(--espresso)]">
              Cart khali hai, dumpling udaas hai
            </h3>
            <p className="mt-2 text-sm text-[var(--espresso-muted)] max-w-xs leading-relaxed">
              Looks like you haven't picked your dumplings yet. Steamed and pan-fried dumplings are ready to order.
            </p>
            <button
              onClick={() => {
                navigate('/#menu');
              }}
              className="mt-6 px-6 py-3 bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] font-bold text-sm rounded-xl clay-cta-button active:scale-95 transition-ui flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Dumpling Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          /* Filled Cart Items + Checkout Inputs */
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 divide-y divide-[var(--cream-border)]/60">
            {/* Items List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[var(--espresso-muted)] font-medium">
                <span>Selected Items</span>
                <button
                  onClick={clearCart}
                  className="text-xs text-[var(--coral)] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear all</span>
                </button>
              </div>

              {cart.map((item) => {
                const itemSubtotal = item.unitPrice * item.quantity;
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-[var(--cream)] border border-[var(--cream-border)] flex items-center justify-between gap-3 shadow-2xs"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="font-serif font-bold text-sm text-[var(--espresso)] truncate">
                          {item.name}
                        </h4>
                        {item.itemType === 'frozen' && (
                          <span className="text-[10px] font-bold text-[var(--coral)] bg-[var(--color-literal-fff2f0)] px-1.5 py-0.2 rounded border border-[var(--coral)]/20">
                            Frozen
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[var(--espresso-muted)] mt-0.5">
                        <span className="font-medium">{item.packSize} pcs pack</span>
                        <span>·</span>
                        <span className="price-value">Rs {item.unitPrice.toLocaleString()} each</span>
                      </div>
                      <div className="text-xs price-value text-[var(--espresso)] mt-1">
                        Rs {itemSubtotal.toLocaleString()}
                      </div>
                    </div>

                    {/* Quantity Stepper */}
                    <div className="flex items-center gap-1.5 bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-lg p-0.5 shrink-0">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded flex items-center justify-center hover:bg-[var(--cream-surface)] text-[var(--espresso)] transition-colors"
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center num-value font-bold text-xs text-[var(--espresso)]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded flex items-center justify-center hover:bg-[var(--cream-surface)] text-[var(--espresso)] transition-colors"
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-6 h-6 rounded flex items-center justify-center hover:bg-rose-100 text-rose-600 transition-colors ml-1"
                        aria-label={`Remove ${item.name}`}
                        title="Remove"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Customer Delivery Details for WhatsApp Pre-population */}
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--espresso)]">
                  Karachi Delivery Details
                </span>
                <span className="text-[11px] text-[var(--espresso-muted)]">Optional</span>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--espresso)] mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="w-full text-xs sm:text-sm px-3 py-2 rounded-xl bg-[var(--cream)] border border-[var(--cream-border)] text-[var(--espresso)] placeholder:text-[var(--espresso-muted)]/60 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--golden)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--espresso)] mb-1">
                  Delivery Address / Area in Karachi
                </label>
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Delivery address in Karachi"
                  className="w-full text-xs sm:text-sm px-3 py-2 rounded-xl bg-[var(--cream)] border border-[var(--cream-border)] text-[var(--espresso)] placeholder:text-[var(--espresso-muted)]/60 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--golden)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--espresso)] mb-1">
                  Payment Preference
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full text-xs sm:text-sm px-3 py-2 rounded-xl bg-[var(--cream)] border border-[var(--cream-border)] text-[var(--espresso)] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[var(--golden)]"
                >
                  {paymentOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price breakdown note */}
            <div className="pt-4 space-y-1.5 text-xs text-[var(--espresso-muted)]">
              <div className="flex justify-between font-bold text-sm text-[var(--espresso)]">
                <span>Items Subtotal:</span>
                <span className="price-value">Rs {totalAmount.toLocaleString()}</span>
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--espresso-muted)]">
                * Delivery charges extra, confirmed on WhatsApp based on your drop-off area.
              </p>
            </div>
          </div>
        )}

        {/* Footer WhatsApp Checkout CTA */}
        {cart.length > 0 && orderUrl && (
          <div className="p-4 sm:p-5 border-t border-[var(--cream-border)] bg-[var(--cream)]">
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 w-full py-3.5 px-5 bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] font-bold text-sm sm:text-base rounded-2xl clay-cta-button active:scale-95 transition-ui flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Send Order on WhatsApp (Rs {totalAmount.toLocaleString()})</span>
            </a>
            <p className="text-center text-[10px] sm:text-[11px] text-[var(--espresso-muted)] mt-2">
              Opens WhatsApp with your ready-made order message instantly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
