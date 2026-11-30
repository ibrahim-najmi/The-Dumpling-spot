export type PackSize = 6 | 12;

export interface MenuItem {
  id: string;
  name: string;
  category: 'steamed' | 'panfried' | 'gravy' | 'frozen';
  description: string;
  price6?: number; // Price for 6 pcs (if available)
  price12: number; // Price for 12 pcs
  singleSize?: boolean; // True if item is only sold in one pack size (e.g., 12 only)
  singleSizeLabel?: string; // e.g., "12 pcs only"
  imageKey: string;
  frozen?: boolean; // Optional: default true. Set false to exclude from frozen page
  frozenSizes?: PackSize[]; // Optional: if specified, only these pack sizes available as frozen
  frozenDescription?: string; // Optional: owner-supplied description for frozen pack
}

export interface FrozenItem {
  name: string;
  packSize: string;
  price: number;
  description?: string;
}

export interface CartItem {
  id: string; // composite key e.g. "heavenly-steam-6-regular" or "heavenly-steam-12-frozen"
  menuItemId: string;
  name: string;
  packSize: PackSize;
  unitPrice: number;
  quantity: number;
  itemType: 'regular' | 'frozen';
  imageKey?: string;
}

export interface ImageSlot {
  path: string;
  alt: string;
  aspectRatio: '1:1' | '4:3' | '16:9';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteConfig {
  DOMAIN: string;
  FOODPANDA_URL: string;
  FROZEN_ITEMS: FrozenItem[];
  FROZEN_DISCOUNT: number;
  FROZEN_COOKING_TEXT: string;
  FROZEN_STORAGE_TEXT: string;
  FROZEN_PACKAGING_TEXT: string;
  DELIVERY_CHARGES_TEXT: string;
  MIN_ORDER_TEXT: string;
  HOURS_TEXT: string;
  SERVICE_AREAS: string[];
  ABOUT_TEXT: string;
  brand: {
    name: string;
    city: string;
    currency: string;
    currencySymbol: string;
  };
  whatsapp: {
    number: string;
    displayPhone: string;
  };
  delivery: {
    coverage: string;
    paymentNote: string;
    paymentMethods: string[];
  };
  hours: {
    timing?: string;
    days?: string;
  };
  TESTIMONIALS: Array<{
    id: string;
    author: string;
    area: string;
    rating: number;
    quote: string;
  }>;
  instagramHandle: string;
  instagramUrl: string;
  images: Record<string, ImageSlot>;
  menu: MenuItem[];
  faqs: FaqItem[];
}

