'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, ProductOption } from '@/types';

type AddInput = {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity?: number;
  selectedSize?: ProductOption;
  selectedExtras?: ProductOption[];
  instructions?: string;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (item: AddInput) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'cnc-cart-v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed as CartItem[]);
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isLoaded]);

  const addItem = (input: AddInput) => {
    const extrasTotal = (input.selectedExtras ?? []).reduce((sum, extra) => sum + extra.priceDelta, 0);
    const sizeDelta = input.selectedSize?.priceDelta ?? 0;
    const unitPrice = input.price + extrasTotal + sizeDelta;
    const key = [input.productId, input.selectedSize?.id ?? '', ...(input.selectedExtras ?? []).map((extra) => extra.id).sort()].join(':');
    setItems((current) => {
      const existing = current.find((item) => item.key === key);
      if (existing) {
        return current.map((item) => item.key === key ? { ...item, quantity: item.quantity + (input.quantity ?? 1) } : item);
      }
      return [...current, { key, productId: input.productId, name: input.name, image: input.image, quantity: input.quantity ?? 1, unitPrice, selectedSize: input.selectedSize, selectedExtras: input.selectedExtras, instructions: input.instructions }];
    });
  };

  const removeItem = (key: string) => setItems((current) => current.filter((item) => item.key !== key));
  const updateQuantity = (key: string, quantity: number) => setItems((current) => current.map((item) => item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item));
  const clearCart = () => setItems([]);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const value = useMemo(() => ({ items, itemCount, subtotal, addItem, removeItem, updateQuantity, clearCart }), [items, itemCount, subtotal]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
