import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_CONFIG, getFrozenPrice } from '../src/config/siteConfig';
import {
  addCartLine,
  buildWhatsAppMessage,
  CART_STORAGE_KEY,
  createCartLine,
  createWhatsAppUrl,
  getCartTotals,
  LEGACY_CART_STORAGE_KEY,
  loadCartFromStorage,
  normalizeCartLines,
  removeCartLine,
  setCartLineQuantity,
  type CartStorage,
} from '../src/cart/cartUtils';

class MemoryStorage implements CartStorage {
  data = new Map<string, string>();
  getItem(key: string) { return this.data.get(key) ?? null; }
  setItem(key: string, value: string) { this.data.set(key, value); }
  removeItem(key: string) { this.data.delete(key); }
}

test('regular and frozen versions of one item remain separate cart lines', () => {
  const item = SITE_CONFIG.menu.find((entry) => entry.id === 'heavenly-steam');
  assert.ok(item);
  const regular = createCartLine(item, 6, 1, 'regular');
  const frozen = createCartLine(item, 6, 1, 'frozen');
  assert.ok(regular && frozen);
  const cart = addCartLine(addCartLine([], regular), frozen);
  assert.equal(cart.length, 2);
  assert.notEqual(cart[0].id, cart[1].id);
  assert.deepEqual(cart.map((line) => line.itemType).sort(), ['frozen', 'regular']);
});

test('quantity updates, removal, totals, and counts are consistent', () => {
  const item = SITE_CONFIG.menu.find((entry) => entry.id === 'heavenly-steam');
  assert.ok(item);
  const line = createCartLine(item, 6, 1, 'regular');
  assert.ok(line);
  let cart = addCartLine([], line);
  cart = setCartLineQuantity(cart, line.id, 3);
  assert.deepEqual(getCartTotals(cart), { totalItems: 3, totalAmount: line.unitPrice * 3 });
  cart = removeCartLine(cart, line.id);
  assert.deepEqual(getCartTotals(cart), { totalItems: 0, totalAmount: 0 });
});

test('every supported frozen size is MENU price minus the configured discount', () => {
  for (const item of SITE_CONFIG.menu) {
    const size6 = getFrozenPrice(item, 6);
    const size12 = getFrozenPrice(item, 12);
    assert.equal(size6, item.price6 === undefined || item.singleSize || item.frozen === false
      ? undefined
      : item.price6 - SITE_CONFIG.FROZEN_DISCOUNT, `${item.id} 6 pcs`);
    assert.equal(size12, item.frozen === false ? undefined : item.price12 - SITE_CONFIG.FROZEN_DISCOUNT, `${item.id} 12 pcs`);
  }
});

test('WhatsApp URL uses digits, encodes the existing message format, and includes lines and total', () => {
  const item = SITE_CONFIG.menu.find((entry) => entry.id === 'heavenly-steam');
  assert.ok(item);
  const regular = createCartLine(item, 6, 2, 'regular');
  const frozen = createCartLine(item, 12, 1, 'frozen');
  assert.ok(regular && frozen);
  const message = buildWhatsAppMessage([regular, frozen], 'Hatim', 'Karachi', 'Cash on Delivery (COD)');
  const url = createWhatsAppUrl('+92 (335) 246-4257', message);
  const parsed = new URL(url);
  assert.match(parsed.pathname.slice(1), /^\d+$/);
  assert.equal(parsed.searchParams.get('text'), message);
  assert.match(message, /2x Heavenly Steam Dumplings \(6 pcs\)/);
  assert.match(message, /1x Frozen Heavenly Steam Dumplings \(12 pcs\)/);
  assert.match(message, new RegExp(`Total: Rs ${((regular.unitPrice * 2) + frozen.unitPrice).toLocaleString()}`));
});

test('old lines migrate to regular, recalculate price, and remove the old key', () => {
  const storage = new MemoryStorage();
  const item = SITE_CONFIG.menu.find((entry) => entry.id === 'heavenly-steam');
  assert.ok(item);
  storage.setItem(LEGACY_CART_STORAGE_KEY, JSON.stringify([{
    id: 'heavenly-steam-6', menuItemId: item.id, name: item.name, packSize: 6,
    unitPrice: 1, quantity: 2,
  }]));
  const cart = loadCartFromStorage(storage);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].itemType, 'regular');
  assert.equal(cart[0].unitPrice, item.price6);
  assert.equal(storage.getItem(LEGACY_CART_STORAGE_KEY), null);
});

test('corrupt JSON, invalid lines, and storage failures return an empty cart without throwing', () => {
  const corrupt = new MemoryStorage();
  corrupt.setItem(CART_STORAGE_KEY, '{broken');
  assert.doesNotThrow(() => assert.deepEqual(loadCartFromStorage(corrupt), []));

  const invalid = new MemoryStorage();
  invalid.setItem(CART_STORAGE_KEY, JSON.stringify([
    null,
    { menuItemId: 'missing', packSize: 6, quantity: 1, itemType: 'regular' },
    { menuItemId: 'heavenly-steam', packSize: 6, quantity: 100, itemType: 'regular' },
    { menuItemId: 'heavenly-steam', packSize: 6, quantity: 1, itemType: 'other' },
  ]));
  assert.deepEqual(normalizeCartLines(JSON.parse(invalid.getItem(CART_STORAGE_KEY) ?? 'null')), []);

  const throwingStorage: CartStorage = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
    removeItem() { throw new Error('blocked'); },
  };
  assert.doesNotThrow(() => assert.deepEqual(loadCartFromStorage(throwingStorage), []));
});
