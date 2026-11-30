import React, { useState, useEffect, useRef } from 'react';
import { X, Minus, Plus, ShoppingBag, Check, Snowflake } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SITE_CONFIG, getFrozenPrice } from '../config/siteConfig';
import { PackSize } from '../types';
import { ImageWithPlaceholder } from './Mascot';

export const ProductModal: React.FC = () => {
  const { selectedModalItem, selectedModalMode, setSelectedModalItem, addToCart } = useCart();
  const isFrozen = selectedModalMode === 'frozen';

  const isSingle =
    selectedModalItem?.singleSize ||
    (isFrozen && selectedModalItem?.frozenSizes && !selectedModalItem.frozenSizes.includes(6));

  const [packSize, setPackSize] = useState<PackSize>(6);
  const [quantity, setQuantity] = useState(1);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (selectedModalItem) {
      setPackSize(isSingle ? 12 : 6);
      setQuantity(1);
      setAddedSuccess(false);
    }
  }, [selectedModalItem, isSingle]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedModalItem(null);
      }
    };
    if (selectedModalItem) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => closeButtonRef.current?.focus());
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedModalItem, setSelectedModalItem]);

  if (!selectedModalItem) return null;

  const regularUnitPrice =
    packSize === 6 && selectedModalItem.price6 !== undefined
      ? selectedModalItem.price6
      : (selectedModalItem.price12 ?? 0);

  const unitPrice = isFrozen
    ? (getFrozenPrice(selectedModalItem, packSize) ?? regularUnitPrice - SITE_CONFIG.FROZEN_DISCOUNT)
    : regularUnitPrice;

  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(selectedModalItem, packSize, quantity, isFrozen ? 'frozen' : 'regular');
    setAddedSuccess(true);
    setTimeout(() => {
      setSelectedModalItem(null);
      setAddedSuccess(false);
    }, 400);
  };

  const frozenImageSlot = SITE_CONFIG.images.frozen_pack;
  const regularImageSlot = SITE_CONFIG.images[selectedModalItem.imageKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[var(--espresso)]/60 backdrop-blur-xs transition-opacity duration-200"
      onClick={() => setSelectedModalItem(null)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-item-title"
    >
      {/* Modal / Bottom Sheet Container */}
      <div
        className="modal-sheet w-full sm:max-w-lg min-w-0 bg-[var(--cream-card)] rounded-t-[32px] sm:rounded-[28px] shadow-[var(--shadow-literal-5)] overflow-hidden max-h-[90dvh] flex flex-col animate-in fade-in slide-in-from-bottom duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Swipe / Drag Handle Indicator */}
        <div className="w-12 h-1.5 bg-[var(--cream-border)] rounded-full mx-auto mt-3 sm:hidden" />

        {/* Header & Close Button */}
        <div className="relative p-4 sm:p-5 pb-0 flex items-center justify-between">
          {isFrozen ? (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--coral)] bg-[var(--color-literal-fff2f0)] px-2.5 py-0.5 rounded-md border border-[var(--coral)]/20">
              <Snowflake className="w-3.5 h-3.5 text-[var(--coral)]" />
              <span>Frozen Dumplings</span>
            </span>
          ) : (
            <span className="text-xs font-semibold text-[var(--espresso-muted)]">
              {selectedModalItem.category === 'steamed'
                ? 'Steamed Dumplings'
                : selectedModalItem.category === 'panfried'
                ? 'Pan-Fried Dumplings'
                : 'Gravy Dumplings'}
            </span>
          )}

          <button
            ref={closeButtonRef}
            onClick={() => setSelectedModalItem(null)}
            className="min-h-11 min-w-11 rounded-full bg-[var(--cream)] hover:bg-[var(--cream-surface)] text-[var(--espresso)] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {/* Photo (4:3 aspect) */}
          <div className="w-full min-w-0 rounded-2xl overflow-hidden shadow-[var(--shadow-literal-1)]">
            {isFrozen ? (
              frozenImageSlot?.path ? (
                <img
                  src={frozenImageSlot.path}
                  alt={frozenImageSlot.alt || `${selectedModalItem.name} Frozen Pack`}
                  width={640}
                  height={640}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-52 sm:h-64 object-cover"
                />
              ) : (
                <div className="w-full h-52 sm:h-64 bg-[var(--cream-card)] flex flex-col items-center justify-center p-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-[var(--cream)] border border-[var(--cream-border)] flex items-center justify-center mb-3">
                    <Snowflake className="w-8 h-8 text-[var(--golden)]" />
                  </div>
                  <span className="text-base font-bold font-serif text-[var(--espresso)]">
                    Frozen Pack (Ready to Cook at Home)
                  </span>
                  <span className="text-xs text-[var(--espresso-muted)] mt-1 max-w-xs">
                    Delivered frozen across Karachi.
                  </span>
                </div>
              )
            ) : (
              <ImageWithPlaceholder
                src={regularImageSlot?.path}
                alt={regularImageSlot?.alt || selectedModalItem.name}
                aspectRatio="4:3"
                itemTitle={selectedModalItem.name}
                loading="eager"
                fetchPriority="high"
                className="w-full h-52 sm:h-64 object-cover"
              />
            )}
          </div>

          <div>
            <h2
              id="modal-item-title"
              className="font-serif font-black text-xl sm:text-2xl text-[var(--espresso)]"
            >
              {isFrozen ? `${selectedModalItem.name} (Frozen)` : selectedModalItem.name}
            </h2>

            {/* Description: show frozenDescription if frozen; regular description if regular */}
            {isFrozen ? (
              selectedModalItem.frozenDescription ? (
                <p className="mt-2 text-sm text-[var(--espresso-muted)] leading-relaxed">
                  {selectedModalItem.frozenDescription}
                </p>
              ) : null
            ) : (
              selectedModalItem.description ? (
                <p className="mt-2 text-sm text-[var(--espresso-muted)] leading-relaxed">
                  {selectedModalItem.description}
                </p>
              ) : null
            )}
          </div>

          {/* Pack Size Selector */}
          <div className="pt-2">
            <label className="block text-xs font-bold text-[var(--espresso)] mb-2">
              Choose Pack Size
            </label>

            {!isSingle ? (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPackSize(6)}
                  className={`p-3 rounded-xl border text-left transition-ui flex flex-col justify-between ${
                    packSize === 6
                      ? 'border-[var(--golden)] bg-[var(--golden)]/10 ring-2 ring-[var(--golden)]'
                      : 'border-[var(--cream-border)] bg-[var(--cream)] hover:bg-[var(--cream-surface)]'
                  }`}
                >
                  <span className="text-xs font-bold text-[var(--espresso)]">6 Pieces</span>
                  <span className="text-sm price-value text-[var(--espresso)] mt-1">
                    Rs {((selectedModalItem.price6 ?? 0) - (isFrozen ? SITE_CONFIG.FROZEN_DISCOUNT : 0)).toLocaleString()}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPackSize(12)}
                  className={`p-3 rounded-xl border text-left transition-ui flex flex-col justify-between ${
                    packSize === 12
                      ? 'border-[var(--golden)] bg-[var(--golden)]/10 ring-2 ring-[var(--golden)]'
                      : 'border-[var(--cream-border)] bg-[var(--cream)] hover:bg-[var(--cream-surface)]'
                  }`}
                >
                  <span className="text-xs font-bold text-[var(--espresso)]">12 Pieces</span>
                  <span className="text-sm price-value text-[var(--espresso)] mt-1">
                    Rs {(selectedModalItem.price12 - (isFrozen ? SITE_CONFIG.FROZEN_DISCOUNT : 0)).toLocaleString()}
                  </span>
                </button>
              </div>
            ) : (
              <div className="p-3 rounded-xl border border-[var(--cream-border)] bg-[var(--cream)] flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[var(--espresso)] block">
                    {selectedModalItem.singleSizeLabel || '12 Pieces Box'}
                  </span>
                  <span className="text-[11px] text-[var(--espresso-muted)]">
                    Single pack size
                  </span>
                </div>
                <span className="text-sm price-value text-[var(--espresso)]">
                  Rs {(selectedModalItem.price12 - (isFrozen ? SITE_CONFIG.FROZEN_DISCOUNT : 0)).toLocaleString()}
                </span>
              </div>
            )}

          </div>

          {/* Quantity Stepper & Subtotal row */}
          <div className="pt-2 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[var(--espresso)] block">
                Quantity
              </span>
              <div className="mt-1.5 flex items-center gap-3 bg-[var(--cream)] border border-[var(--cream-border)] rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="w-8 h-8 rounded-lg bg-[var(--cream-card)] hover:bg-[var(--cream-surface)] disabled:opacity-40 flex items-center justify-center font-bold text-[var(--espresso)] transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="num-value font-bold text-sm text-[var(--espresso)] px-2">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-8 h-8 rounded-lg bg-[var(--cream-card)] hover:bg-[var(--cream-surface)] flex items-center justify-center font-bold text-[var(--espresso)] transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-[var(--espresso-muted)] block font-medium">Item Total</span>
              <span className="text-xl price-value text-[var(--espresso)]">
                Rs {totalPrice.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Add To Cart Action */}
        <div className="p-4 sm:p-5 border-t border-[var(--cream-border)] bg-[var(--cream-card)]">
          <button
            type="button"
            onClick={handleAddToCart}
            className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 clay-cta-button transition-ui active:scale-[0.98] cursor-pointer ${
              addedSuccess
                ? 'bg-emerald-600 text-white'
                : 'bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)]'
            }`}
          >
            {addedSuccess ? (
              <>
                <Check className="w-5 h-5 stroke-[2.5]" />
                <span>Added to Cart!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Cart · Rs {totalPrice.toLocaleString()}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

