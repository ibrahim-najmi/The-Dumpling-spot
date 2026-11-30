import { SITE_CONFIG, getFrozenPrice } from '../config/siteConfig';
import type { CartItem, MenuItem, PackSize } from '../types';

export const CART_STORAGE_KEY = 'dumpling-cart-v2';
export const LEGACY_CART_STORAGE_KEY = 'the_dumpling_spot_cart_v1';
export const WHATSAPP_GREETING = "Assalam o Alaikum! I'd like to place an order from The Dumpling Spot.";

export interface CartStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function getMenuItem(menuItemId: string): MenuItem | undefined {
  return SITE_CONFIG.menu.find((item) => item.id === menuItemId);
}

export function getUnitPrice(item: MenuItem, packSize: PackSize, itemType: 'regular' | 'frozen'): number | undefined {
  if (itemType === 'frozen') return getFrozenPrice(item, packSize);
  if (packSize === 6) {
    if (item.singleSize || item.price6 === undefined) return undefined;
    return item.price6;
  }
  return item.price12;
}

export function createCartLine(
  item: MenuItem,
  packSize: PackSize,
  quantity: number,
  itemType: 'regular' | 'frozen',
): CartItem | undefined {
  const unitPrice = getUnitPrice(item, packSize, itemType);
  if (unitPrice === undefined || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return undefined;
  return {
    id: `${item.id}-${packSize}-${itemType}`,
    menuItemId: item.id,
    name: item.name,
    packSize,
    unitPrice,
    quantity,
    itemType,
    imageKey: item.imageKey,
  };
}

export function addCartLine(cart: CartItem[], line: CartItem): CartItem[] {
  const normalized = normalizeCartLines(cart);
  const existing = normalized.find((entry) => entry.id === line.id);
  if (existing) {
    return normalized.map((entry) => entry.id === line.id
      ? { ...line, quantity: Math.min(99, entry.quantity + line.quantity) }
      : entry);
  }
  return [...normalized, line];
}

export function setCartLineQuantity(cart: CartItem[], cartItemId: string, quantity: number): CartItem[] {
  const normalized = normalizeCartLines(cart);
  if (!Number.isInteger(quantity)) return normalized;
  if (quantity <= 0) return normalized.filter((item) => item.id !== cartItemId);
  return normalized.map((item) => item.id === cartItemId
    ? { ...item, quantity: Math.min(99, quantity) }
    : item);
}

export function removeCartLine(cart: CartItem[], cartItemId: string): CartItem[] {
  return normalizeCartLines(cart).filter((item) => item.id !== cartItemId);
}

export function getCartTotals(cart: CartItem[]): { totalItems: number; totalAmount: number } {
  return normalizeCartLines(cart).reduce((totals, item) => ({
    totalItems: totals.totalItems + item.quantity,
    totalAmount: totals.totalAmount + item.quantity * item.unitPrice,
  }), { totalItems: 0, totalAmount: 0 });
}

export function normalizeCartLines(value: unknown, migrateMissingType = false): CartItem[] {
  if (!Array.isArray(value)) return [];
  const normalized: CartItem[] = [];

  for (const candidate of value) {
    if (!isRecord(candidate)) continue;
    const menuItemId = typeof candidate.menuItemId === 'string' ? candidate.menuItemId : '';
    const item = getMenuItem(menuItemId);
    const packSize = candidate.packSize;
    const quantity = candidate.quantity;
    const storedType = candidate.itemType ?? candidate.type;
    const itemType = storedType === 'regular' || storedType === 'frozen'
      ? storedType
      : migrateMissingType && storedType === undefined
        ? 'regular'
        : undefined;
    if (!item || (packSize !== 6 && packSize !== 12) || !itemType) continue;
    if (!Number.isInteger(quantity) || (quantity as number) < 1 || (quantity as number) > 99) continue;

    const line = createCartLine(item, packSize, quantity as number, itemType);
    if (line) normalized.push(line);
  }
  return normalized;
}

export function loadCartFromStorage(storage: CartStorage): CartItem[] {
  let current: string | null = null;
  let legacy: string | null = null;
  try {
    current = storage.getItem(CART_STORAGE_KEY);
  } catch {
    // Restricted storage is treated as an empty cart.
  }
  try {
    legacy = storage.getItem(LEGACY_CART_STORAGE_KEY);
  } catch {
    // Continue with the versioned cart if the old key is inaccessible.
  }
  try {
    storage.removeItem(LEGACY_CART_STORAGE_KEY);
  } catch {
    // Storage cleanup must never prevent the site from rendering.
  }

  if (current !== null) {
    try {
      return normalizeCartLines(JSON.parse(current));
    } catch {
      return [];
    }
  }
  if (legacy === null) return [];
  try {
    return normalizeCartLines(JSON.parse(legacy), true);
  } catch {
    return [];
  }
}

export function saveCartToStorage(storage: CartStorage, cart: CartItem[]): void {
  try {
    storage.setItem(CART_STORAGE_KEY, JSON.stringify(normalizeCartLines(cart)));
  } catch {
    // Storage quota and permission errors do not affect cart actions.
  }
}

export function buildWhatsAppMessage(
  cart: CartItem[],
  customerName = '',
  deliveryAddress = '',
  paymentMethod = 'Cash on Delivery (COD)',
): string {
  if (cart.length === 0) return WHATSAPP_GREETING;
  const safeCart = normalizeCartLines(cart);
  if (safeCart.length === 0) return WHATSAPP_GREETING;
  const itemsLines = safeCart.map((item) => {
    const prefix = item.itemType === 'frozen' ? 'Frozen ' : '';
    return `${item.quantity}x ${prefix}${item.name} (${item.packSize} pcs) - Rs ${(item.unitPrice * item.quantity).toLocaleString()}`;
  }).join('\n');
  const total = safeCart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  return [
    `Assalam o Alaikum! I'd like to order from The Dumpling Spot:`,
    ``,
    itemsLines,
    ``,
    `Total: Rs ${total.toLocaleString()} (delivery charges extra, confirmed on WhatsApp)`,
    ``,
    `Name: ${customerName.trim()}`,
    `Delivery address / area: ${deliveryAddress.trim()}`,
    `Payment preference (COD / Bank transfer / Easypaisa / JazzCash): ${paymentMethod || 'Cash on Delivery (COD)'}`,
  ].join('\n');
}

export function createWhatsAppUrl(number: string | undefined, message: string): string {
  const digits = (number ?? '').replace(/\D/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
