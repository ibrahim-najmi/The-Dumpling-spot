import React, { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from 'react';
import { CartItem, MenuItem, PackSize } from '../types';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  createCartLine,
  createWhatsAppUrl,
  addCartLine,
  getCartTotals,
  loadCartFromStorage,
  normalizeCartLines,
  removeCartLine,
  saveCartToStorage,
  buildWhatsAppMessage,
  setCartLineQuantity,
} from '../cart/cartUtils';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, packSize: PackSize, quantity: number, itemType?: 'regular' | 'frozen') => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalAmount: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  selectedModalItem: MenuItem | null;
  selectedModalMode: 'regular' | 'frozen';
  setSelectedModalItem: (item: MenuItem | null, mode?: 'regular' | 'frozen', trigger?: HTMLElement | null) => void;
  customerName: string;
  setCustomerName: (name: string) => void;
  deliveryAddress: string;
  setDeliveryAddress: (address: string) => void;
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
  getWhatsAppOrderUrl: () => string;
  getGeneralWhatsAppUrl: () => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function safeReadCart(): CartItem[] {
  try {
    return loadCartFromStorage(window.localStorage);
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(safeReadCart);
  const [isCartDrawerOpen, setIsCartDrawerOpenState] = useState(false);
  const [selectedModalItem, setSelectedModalItemState] = useState<MenuItem | null>(null);
  const [selectedModalMode, setSelectedModalMode] = useState<'regular' | 'frozen'>('regular');
  const cartTriggerRef = useRef<HTMLElement | null>(null);
  const modalTriggerRef = useRef<HTMLElement | null>(null);

  const setIsCartDrawerOpen = useCallback((open: boolean) => {
    if (open && document.activeElement instanceof HTMLElement) cartTriggerRef.current = document.activeElement;
    setIsCartDrawerOpenState(open);
    if (!open) requestAnimationFrame(() => cartTriggerRef.current?.focus({ preventScroll: true }));
  }, []);

  const setSelectedModalItem = useCallback((item: MenuItem | null, mode: 'regular' | 'frozen' = 'regular', trigger?: HTMLElement | null) => {
    if (item) {
      modalTriggerRef.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      setSelectedModalMode(mode);
    }
    setSelectedModalItemState(item);
    if (!item) requestAnimationFrame(() => modalTriggerRef.current?.focus({ preventScroll: true }));
  }, []);

  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery (COD)');

  useEffect(() => {
    try {
      saveCartToStorage(window.localStorage, cart);
      window.localStorage.removeItem('the_dumpling_spot_cart_v1');
    } catch {
      // Local storage can be disabled by browser settings.
    }
  }, [cart]);

  const addToCart = useCallback((item: MenuItem, packSize: PackSize, quantity: number, itemType: 'regular' | 'frozen' = 'regular') => {
    if (!Number.isInteger(quantity) || quantity < 1) return;
    const authoritativeItem = SITE_CONFIG.menu.find((entry) => entry.id === item.id);
    if (!authoritativeItem) return;
    const line = createCartLine(authoritativeItem, packSize, Math.min(quantity, 99), itemType);
    if (!line) return;
    setCart((previous) => addCartLine(previous, line));
  }, []);

  const updateQuantity = useCallback((cartItemId: string, quantity: number) => {
    if (!Number.isInteger(quantity)) return;
    setCart((previous) => setCartLineQuantity(previous, cartItemId, quantity));
  }, []);

  const removeFromCart = useCallback((cartItemId: string) => {
    setCart((previous) => removeCartLine(previous, cartItemId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);
  const normalizedCart = normalizeCartLines(cart);
  const { totalItems, totalAmount } = getCartTotals(normalizedCart);

  const getWhatsAppOrderUrl = useCallback(() => {
    try {
      const message = buildWhatsAppMessage(normalizedCart, customerName, deliveryAddress, paymentMethod);
      return createWhatsAppUrl(SITE_CONFIG.whatsapp?.number, message);
    } catch {
      return createWhatsAppUrl(SITE_CONFIG.whatsapp?.number, "Assalam o Alaikum! I'd like to place an order from The Dumpling Spot.");
    }
  }, [normalizedCart, customerName, deliveryAddress, paymentMethod]);

  const getGeneralWhatsAppUrl = useCallback(() => createWhatsAppUrl(
    SITE_CONFIG.whatsapp?.number,
    "Assalam o Alaikum! I'd like to place an order from The Dumpling Spot.",
  ), []);

  return (
    <CartContext.Provider value={{
      cart: normalizedCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      totalItems,
      totalAmount,
      isCartDrawerOpen,
      setIsCartDrawerOpen,
      selectedModalItem,
      selectedModalMode,
      setSelectedModalItem,
      customerName,
      setCustomerName,
      deliveryAddress,
      setDeliveryAddress,
      paymentMethod,
      setPaymentMethod,
      getWhatsAppOrderUrl,
      getGeneralWhatsAppUrl,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
