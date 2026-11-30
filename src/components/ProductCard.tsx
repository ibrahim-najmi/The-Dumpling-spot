import React, { useState } from 'react';
import { Plus, Check, Snowflake } from 'lucide-react';
import { MenuItem, PackSize } from '../types';
import { SITE_CONFIG, getFrozenPrice } from '../config/siteConfig';
import { useCart } from '../context/CartContext';
import { ImageWithPlaceholder } from './Mascot';

interface ProductCardProps {
  item: MenuItem;
  mode?: 'regular' | 'frozen';
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ item, mode = 'regular', priority = false }) => {
  const { addToCart, setSelectedModalItem } = useCart();
  const isFrozen = mode === 'frozen';

  const isSingle =
    item.singleSize || (isFrozen && item.frozenSizes && !item.frozenSizes.includes(6));

  const [selectedPackSize, setSelectedPackSize] = useState<PackSize>(
    isSingle ? 12 : 6
  );
  const [showAddedFlash, setShowAddedFlash] = useState(false);

  const regularPrice =
    selectedPackSize === 6 && item.price6 !== undefined
      ? item.price6
      : (item.price12 ?? 0);

  const currentPrice = isFrozen
    ? (getFrozenPrice(item, selectedPackSize) ?? regularPrice - SITE_CONFIG.FROZEN_DISCOUNT)
    : regularPrice;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(item, selectedPackSize, 1, isFrozen ? 'frozen' : 'regular');
    setShowAddedFlash(true);
    setTimeout(() => setShowAddedFlash(false), 1200);
  };

  const handlePackSelect = (size: PackSize, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedPackSize(size);
  };

  const handleCardClick = (event: React.MouseEvent<HTMLElement>) => {
    setSelectedModalItem(item, isFrozen ? 'frozen' : 'regular', event.currentTarget);
  };

  // Image resolution: frozen never reuses cooked photo unless an explicit frozen pack image is provided
  const frozenImageSlot = SITE_CONFIG.images.frozen_pack;
  const regularImageSlot = SITE_CONFIG.images[item.imageKey];

  return (
    <article
      onClick={handleCardClick}
      tabIndex={-1}
      className="group relative bg-[var(--cream-card)] hover:bg-[var(--color-literal-fffdf9)] border border-[var(--cream-border)] hover:border-[var(--golden)] rounded-[24px] p-3 sm:p-4 lg:p-5 transition-ui duration-300 shadow-[var(--shadow-literal-1)] hover:shadow-[var(--shadow-literal-5)] cursor-pointer flex flex-col justify-between"
    >
      <div>
        {/* Top meta row: Category & Pack Badge */}
        <div className="flex items-center justify-between gap-2 mb-2">
          {isFrozen ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--coral)] bg-[var(--color-literal-fff2f0)] px-2 py-0.5 rounded-md border border-[var(--coral)]/20">
              <Snowflake className="w-3 h-3 text-[var(--coral)]" />
              <span>Frozen</span>
            </span>
          ) : (
            <span className="text-[11px] font-semibold text-[var(--espresso-muted)]">
              {item.category === 'steamed'
                ? 'Steamed Dumpling'
                : item.category === 'panfried'
                ? 'Pan-Fried Dumpling'
                : 'Gravy Dumpling'}
            </span>
          )}

          {isSingle && (
            <span className="text-[11px] font-medium text-[var(--espresso-muted)]">
              {item.singleSizeLabel || '12 pcs only'}
            </span>
          )}
        </div>

        {/* Content & Photo Split */}
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-serif font-bold text-base sm:text-lg text-[var(--espresso)] leading-snug group-hover:text-[var(--espresso)]">
              {isFrozen ? `${item.name} (Frozen)` : item.name}
            </h3>

            {/* Description: show frozenDescription if frozen; only show regular description if not frozen */}
            {isFrozen ? (
              item.frozenDescription ? (
                <p className="mt-1.5 text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed font-normal">
                  {item.frozenDescription}
                </p>
              ) : null
            ) : item.description ? (
              <p className="mt-1.5 text-xs sm:text-sm text-[var(--espresso-muted)] leading-relaxed font-normal">
                {item.description}
              </p>
            ) : null}
          </div>

          {/* Right side photo */}
          <div className="w-[72px] h-[72px] sm:w-24 sm:h-24 shrink-0 rounded-xl overflow-hidden shadow-2xs border border-[var(--cream-border)]">
            {isFrozen ? (
              frozenImageSlot?.path ? (
                <img
                  src={frozenImageSlot.path}
                  alt={frozenImageSlot.alt || `${item.name} Frozen Pack`}
                  width={320}
                  height={320}
                  loading={priority ? 'eager' : 'lazy'}
                  fetchPriority={priority ? 'high' : 'auto'}
                  className="w-full h-full object-cover group-hover:translate-y-[-2px] transition-transform duration-300"
                />
              ) : (
                /* Isolated clean Frozen Pack Placeholder Illustration (no cooked dish photo) */
                <div className="w-full h-full bg-[var(--cream-card)] flex flex-col items-center justify-center p-2 text-center text-[var(--espresso)] group-hover:bg-[var(--color-literal-fff3e0)] transition-colors">
                  <div className="w-10 h-10 rounded-full bg-[var(--cream)] border border-[var(--cream-border)] flex items-center justify-center mb-1">
                    <Snowflake className="w-5 h-5 text-[var(--golden)]" />
                  </div>
                  <span className="text-[10px] font-bold text-[var(--espresso)] leading-tight">
                    Frozen Pack
                  </span>
                </div>
              )
            ) : (
              <ImageWithPlaceholder
                src={regularImageSlot?.path}
                alt={regularImageSlot?.alt || item.name}
                aspectRatio="1:1"
                itemTitle={item.name}
                className="w-full h-full object-cover group-hover:translate-y-[-2px] transition-transform duration-300"
                loading={priority ? 'eager' : 'lazy'}
                fetchPriority={priority ? 'high' : 'auto'}
              />
            )}
          </div>
        </div>
      </div>

      {/* Bottom Controls: Pack Size Selector + Price + Add Button */}
      <div className="mt-4 pt-3 border-t border-[var(--cream-border)]/70 flex items-center justify-between gap-2">
        {/* 6 / 12 pcs selector (if not singleSize) */}
        {!isSingle ? (
          <div
            className="flex items-center p-0.5 bg-[var(--cream)] rounded-lg border border-[var(--cream-border)]"
            onClick={(e) => e.stopPropagation()}
            role="group"
            aria-label="Select dumpling count"
          >
            <button
              type="button"
              onClick={(e) => handlePackSelect(6, e)}
              className={`min-h-11 min-w-11 px-2.5 py-1 text-xs font-bold rounded-md transition-ui ${
                selectedPackSize === 6
                  ? 'bg-[var(--espresso)] text-[var(--cream)] shadow-xs'
                  : 'text-[var(--espresso)] hover:text-[var(--espresso-muted)]'
              }`}
            >
              6 pcs
            </button>
            <button
              type="button"
              onClick={(e) => handlePackSelect(12, e)}
              className={`min-h-11 min-w-11 px-2.5 py-1 text-xs font-bold rounded-md transition-ui ${
                selectedPackSize === 12
                  ? 'bg-[var(--espresso)] text-[var(--cream)] shadow-xs'
                  : 'text-[var(--espresso)] hover:text-[var(--espresso-muted)]'
              }`}
            >
              12 pcs
            </button>
          </div>
        ) : (
          <span className="text-xs font-medium text-[var(--espresso-muted)]">
            Full Box (12 pcs)
          </span>
        )}

        {/* Price & Quick Add Button */}
        <div className="flex items-center gap-2.5">
          <div className="text-right">
            <span className="price-value text-base sm:text-lg text-[var(--espresso)] leading-tight block">
              Rs {currentPrice.toLocaleString()}
            </span>
            {!isFrozen && (
              <span className="currency-label text-[11px] text-[var(--espresso-muted)] block leading-none">
                PKR
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`min-h-11 min-w-11 rounded-full flex items-center justify-center font-bold transition-ui active:scale-90 clay-icon-badge ${
              showAddedFlash
                ? 'bg-emerald-600 text-white'
                : 'bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)]'
            }`}
            aria-label={`Add ${selectedPackSize} pieces of ${item.name}${isFrozen ? ' (Frozen)' : ''} to cart`}
            title="Add to cart"
          >
            {showAddedFlash ? (
              <Check className="w-5 h-5 text-white stroke-[2.5]" />
            ) : (
              <Plus className="w-5 h-5 text-[var(--espresso)] stroke-[2.5]" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

