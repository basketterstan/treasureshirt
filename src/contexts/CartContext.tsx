'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

export interface CheckoutData {
  naam: string;
  email: string;
  telefoon: string;
  levering: string;
  adres: string;
  opmerking: string;
}

export interface CartItem {
  cartKey: string;
  id: string;
  name: string;
  price: number;
  description: string;
  emoji: string;
  size: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (product: Omit<CartItem, 'cartKey' | 'quantity'>) => void;
  remove: (cartKey: string) => void;
  updateQty: (cartKey: string, qty: number) => void;
  checkout: (data: CheckoutData) => Promise<void>;
  checkoutLoading: boolean;
  toast: string;
}

const KEY = 'ts_cart';
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {}
  }, []);

  const save = useCallback((next: CartItem[]) => {
    setItems(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const add = useCallback((product: Omit<CartItem, 'cartKey' | 'quantity'>) => {
    const cartKey = product.size ? `${product.id}__${product.size}` : product.id;
    setItems(prev => {
      const existing = prev.find(i => i.cartKey === cartKey);
      const next = existing
        ? prev.map(i => i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { ...product, cartKey, quantity: 1 }];
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
    showToast(`${product.name}${product.size ? ` — ${product.size}` : ''} toegevoegd`);
  }, []);

  const remove = useCallback((cartKey: string) => {
    setItems(prev => {
      const next = prev.filter(i => i.cartKey !== cartKey);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const updateQty = useCallback((cartKey: string, qty: number) => {
    if (qty <= 0) { remove(cartKey); return; }
    setItems(prev => {
      const next = prev.map(i => i.cartKey === cartKey ? { ...i, quantity: qty } : i);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, [remove]);

  const checkout = useCallback(async (data: CheckoutData) => {
    if (!items.length) return;
    setCheckoutLoading(true);
    try {
      const userId = sessionStorage.getItem('ts_uid') || '';
      const res = await fetch('https://createcheckout-kelvdlqp7a-uc.a.run.app', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          levering: data.levering,
          adres: data.adres,
          opmerking: data.opmerking,
          contact: { naam: data.naam, email: data.email, telefoon: data.telefoon },
          items: items.map(i => ({
            ...i,
            name: i.size ? `${i.name} (${i.size})` : i.name,
          })),
        }),
      });
      const { url, error } = await res.json();
      if (error) throw new Error(error);
      window.location.href = url;
    } catch (err: unknown) {
      alert('Betalingsfout: ' + (err instanceof Error ? err.message : 'Onbekende fout'));
      setCheckoutLoading(false);
    }
  }, [items]);

  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{
      items, count, total, isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add, remove, updateQty, checkout, checkoutLoading, toast,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
