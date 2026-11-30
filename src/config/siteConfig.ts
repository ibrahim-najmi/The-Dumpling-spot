/**
 * ============================================================================
 * THE DUMPLING SPOT - CENTRAL SITE CONFIGURATION
 * ============================================================================
 * 
 * Non-developer guide:
 * To edit prices, WhatsApp numbers, timings, or photos, modify ONLY this file.
 * All changes instantly reflect across the entire website and WhatsApp orders.
 * 
 * Empty config fields:
 * - DOMAIN: When set (e.g. "https://thedumplingspot.pk"), canonical and absolute URLs are used.
 * - FOODPANDA_URL: When set, Foodpanda button appears in the footer.
 * - FROZEN_ITEMS: When items are added, the "/frozen-dumplings/" page is published.
 * - DELIVERY_CHARGES_TEXT, HOURS_TEXT, MIN_ORDER_TEXT, SERVICE_AREAS:
 *     When at least one is set, the "/delivery-faq/" page is published.
 * - ABOUT_TEXT: When set, the "/about/" page is published with the owner's exact text.
 */

import { SiteConfig, FrozenItem, MenuItem, PackSize } from '../types';

// Top-level config constants (empty by default as required by Rule 0)
export const DOMAIN = '';
export const FOODPANDA_URL = '';
export const FROZEN_ITEMS: FrozenItem[] = [];
export const FROZEN_DISCOUNT = 100;
export const FROZEN_COOKING_TEXT = '';
export const FROZEN_STORAGE_TEXT = '';
export const FROZEN_PACKAGING_TEXT = '';
export const DELIVERY_CHARGES_TEXT = '';
export const MIN_ORDER_TEXT = '';
export const HOURS_TEXT = '';
export const SERVICE_AREAS: string[] = [];
export const ABOUT_TEXT = '';
export const TESTIMONIALS: Array<{
  id: string;
  author: string;
  area: string;
  rating: number;
  quote: string;
}> = [];

export const SITE_CONFIG: SiteConfig = {
  DOMAIN,
  FOODPANDA_URL,
  FROZEN_ITEMS,
  FROZEN_DISCOUNT,
  FROZEN_COOKING_TEXT,
  FROZEN_STORAGE_TEXT,
  FROZEN_PACKAGING_TEXT,
  DELIVERY_CHARGES_TEXT,
  MIN_ORDER_TEXT,
  HOURS_TEXT,
  SERVICE_AREAS,
  ABOUT_TEXT,
  TESTIMONIALS,

  brand: {
    name: 'The Dumpling Spot',
    city: 'Karachi, Pakistan',
    currency: 'PKR',
    currencySymbol: 'Rs',
  },

  whatsapp: {
    number: '923352464257',
    displayPhone: '+92 335 2464257',
  },

  delivery: {
    coverage: 'We deliver all over Karachi.',
    paymentNote: "Payment is as per the customer's convenience, confirmed on WhatsApp.",
    paymentMethods: [
      'Cash on Delivery (COD)',
      'Bank Transfer',
      'Easypaisa',
      'JazzCash',
    ],
  },
  hours: {
    timing: HOURS_TEXT,
    days: '',
  },

  instagramHandle: '@thedumpling.spot',
  instagramUrl: 'https://instagram.com/thedumpling.spot',

  images: {
    hero: {
      path: '/src/assets/images/hero_dumplings_basket_1793175227454.jpg',
      alt: 'The Dumpling Spot',
      aspectRatio: '4:3',
    },
    steamed_heavenly: {
      path: '/src/assets/images/steamed_dumplings_close_1793175228128.jpg',
      alt: 'Heavenly Steam Dumplings',
      aspectRatio: '1:1',
    },
    panfried_heavenly: {
      path: '/src/assets/images/panfried_golden_dumplings_1793175228965.jpg',
      alt: 'Heavenly Pan-Fried Chicken Dumplings',
      aspectRatio: '1:1',
    },
    honey_chilli: {
      path: '/src/assets/images/honey_chilli_dumplings_1793175229087.jpg',
      alt: 'Honey Chilli Chicken Dumplings',
      aspectRatio: '1:1',
    },
    steamed_corn: {
      path: '',
      alt: 'Corn-Chick Steam Dumplings',
      aspectRatio: '1:1',
    },
    steamed_cheese: {
      path: '',
      alt: 'Cheesy Chicken Steam Dumplings',
      aspectRatio: '1:1',
    },
    steamed_beef: {
      path: '',
      alt: 'Classic Beef Dumplings',
      aspectRatio: '1:1',
    },
    panfried_corn: {
      path: '',
      alt: 'Corn-Chick Pan-Fried Dumplings',
      aspectRatio: '1:1',
    },
    panfried_cheese: {
      path: '',
      alt: 'Cheesy Chicken Pan-Fried Dumplings',
      aspectRatio: '1:1',
    },
    panfried_fried: {
      path: '',
      alt: 'Fried Chicken Dumplings',
      aspectRatio: '1:1',
    },
    frozen_pack: {
      path: '',
      alt: 'The Dumpling Spot Frozen Dumplings',
      aspectRatio: '1:1',
    },
  },

  // Owner-supplied descriptions exist only for the 6 specified items.
  // Classic Beef, Fried Chicken Dumplings and Honey Chilli Chicken Dumplings show name, pack size and price only.
  // Badges removed per Rule 0.
  menu: [
    // --- STEAMED SECTION ---
    {
      id: 'heavenly-steam',
      name: 'Heavenly Steam Dumplings',
      category: 'steamed',
      description: 'Soft, pillowy dumplings filled with chicken filling, served with special sauce, steamed to perfection.',
      price6: 400,
      price12: 800,
      imageKey: 'steamed_heavenly',
      frozenDescription: 'Soft, pillowy dumplings filled with chicken filling.',
    },
    {
      id: 'corn-chick-steam',
      name: 'Corn-Chick Steam Dumplings',
      category: 'steamed',
      description: 'Soft steamed dumplings stuffed with a wholesome mix of sweet corn and seasoned chicken.',
      price6: 450,
      price12: 850,
      imageKey: 'steamed_corn',
      frozenDescription: 'Soft dumplings stuffed with a wholesome mix of sweet corn and seasoned chicken.',
    },
    {
      id: 'cheesy-chicken-steam',
      name: 'Cheesy Chicken Steam Dumplings',
      category: 'steamed',
      description: 'Soft and savory chicken dumplings filled with gooey, melted cheese, bursting with flavor in every bite.',
      price6: 550,
      price12: 1100,
      imageKey: 'steamed_cheese',
      frozenDescription: 'Soft and savory chicken dumplings filled with gooey, melted cheese, bursting with flavor in every bite.',
    },
    {
      id: 'classic-beef-steam',
      name: 'Classic Beef Dumplings',
      category: 'steamed',
      description: '',
      price12: 1000,
      singleSize: true,
      singleSizeLabel: '12 pcs only',
      imageKey: 'steamed_beef',
    },

    // --- PAN-FRIED SECTION ---
    {
      id: 'heavenly-panfried',
      name: 'Heavenly Pan-Fried Chicken Dumplings',
      category: 'panfried',
      description: 'Crispy, golden-brown dumplings with a savory chicken filling, pan-fried to perfection.',
      price6: 450,
      price12: 850,
      imageKey: 'panfried_heavenly',
      frozenDescription: 'Dumplings with a savory filling.',
    },
    {
      id: 'corn-chick-panfried',
      name: 'Corn-Chick Pan-Fried Dumplings',
      category: 'panfried',
      description: 'Crispy pan-fried dumplings filled with a savory blend of sweet corn and chicken.',
      price6: 550,
      price12: 950,
      imageKey: 'panfried_corn',
      frozenDescription: 'Dumplings filled with a savory blend of sweet corn and chicken.',
    },
    {
      id: 'cheesy-chicken-panfried',
      name: 'Cheesy Chicken Pan-Fried Dumplings',
      category: 'panfried',
      description: 'Golden pan-fried dumplings stuffed with juicy chicken and gooey melted cheese.',
      price6: 600,
      price12: 1100,
      imageKey: 'panfried_cheese',
      frozenDescription: 'Dumplings stuffed with juicy chicken and gooey melted cheese.',
    },
    {
      id: 'fried-chicken-dumplings',
      name: 'Fried Chicken Dumplings',
      category: 'panfried',
      description: '',
      price12: 950,
      singleSize: true,
      singleSizeLabel: '12 pcs only',
      imageKey: 'panfried_fried',
    },

    // --- GRAVY SECTION ---
    {
      id: 'honey-chilli-dumplings',
      name: 'Honey Chilli Chicken Dumplings',
      category: 'gravy',
      description: '',
      price12: 1000,
      singleSize: true,
      singleSizeLabel: '12 pcs only',
      imageKey: 'honey_chilli',
    },
  ],
  faqs: [
    {
      question: 'How do I place an order?',
      answer: 'Choose your dumplings on the site, pick 6 or 12 pieces, and click Order on WhatsApp. Your complete order details are sent to WhatsApp for confirmation.',
    },
    {
      question: 'Where do you deliver?',
      answer: 'We deliver all over Karachi.',
    },
    {
      question: 'How do I pay?',
      answer: "Payment is as per the customer's convenience, confirmed on WhatsApp.",
    },
    {
      question: 'Do you have frozen dumplings?',
      answer: 'Yes, frozen dumplings are available across our entire menu.',
    },
  ],
};

// Helper functions for page availability
export const isFrozenPageLive = (): boolean => {
  return (
    typeof SITE_CONFIG.FROZEN_DISCOUNT === 'number' &&
    SITE_CONFIG.FROZEN_DISCOUNT > 0 &&
    SITE_CONFIG.menu.some((item) => item.frozen !== false)
  );
};

export const getFrozenPrice = (item: MenuItem, size: PackSize): number | undefined => {
  if (item.frozen === false) return undefined;
  if (item.frozenSizes && !item.frozenSizes.includes(size)) return undefined;
  if (size === 6) {
    if (item.singleSize || item.price6 === undefined) return undefined;
    return item.price6 - SITE_CONFIG.FROZEN_DISCOUNT;
  }
  return item.price12 - SITE_CONFIG.FROZEN_DISCOUNT;
};

export const getMinFrozenPrice = (): number => {
  const prices: number[] = [];
  SITE_CONFIG.menu.forEach((item) => {
    if (item.frozen !== false) {
      const p6 = getFrozenPrice(item, 6);
      if (p6 !== undefined) prices.push(p6);
      const p12 = getFrozenPrice(item, 12);
      if (p12 !== undefined) prices.push(p12);
    }
  });
  return prices.length > 0 ? Math.min(...prices) : 300;
};

export const isDeliveryFaqPageLive = (): boolean => {
  return Boolean(
    (SITE_CONFIG.DELIVERY_CHARGES_TEXT && SITE_CONFIG.DELIVERY_CHARGES_TEXT.trim() !== '') ||
    (SITE_CONFIG.HOURS_TEXT && SITE_CONFIG.HOURS_TEXT.trim() !== '') ||
    (SITE_CONFIG.MIN_ORDER_TEXT && SITE_CONFIG.MIN_ORDER_TEXT.trim() !== '') ||
    (SITE_CONFIG.SERVICE_AREAS && SITE_CONFIG.SERVICE_AREAS.length > 0)
  );
};

export const isAboutPageLive = (): boolean => {
  return Boolean(SITE_CONFIG.ABOUT_TEXT && SITE_CONFIG.ABOUT_TEXT.trim() !== '');
};

