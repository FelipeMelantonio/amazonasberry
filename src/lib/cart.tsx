/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  size: string;
  price: number;
  qty: number;
}

interface AddCartItem {
  product: Product;
  size: string;
  price: number;
}

interface CartContextValue {
  items: CartItem[];
  subtotal: number;
  count: number;
  addItem: (item: AddCartItem) => void;
  updateQty: (idx: number, delta: number) => void;
  removeItem: (idx: number) => void;
  clearCart: () => void;
}

const storageKey = "amazonas-berry-cart";
const CartContext = createContext<CartContextValue | null>(null);

function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem(storageKey);
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readCart);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const addItem = ({ product, size, price }: AddCartItem) => {
      setItems((current) => {
        const existing = current.findIndex(
          (item) => item.product.id === product.id && item.size === size,
        );

        if (existing >= 0) {
          return current.map((item, index) =>
            index === existing ? { ...item, qty: item.qty + 1 } : item,
          );
        }

        return [...current, { product, size, price, qty: 1 }];
      });
    };

    const updateQty = (idx: number, delta: number) =>
      setItems((current) =>
        current.map((item, index) =>
          index === idx ? { ...item, qty: Math.max(1, item.qty + delta) } : item,
        ),
      );

    const removeItem = (idx: number) =>
      setItems((current) => current.filter((_, index) => index !== idx));

    return {
      items,
      subtotal: items.reduce((sum, item) => sum + item.price * item.qty, 0),
      count: items.reduce((sum, item) => sum + item.qty, 0),
      addItem,
      updateQty,
      removeItem,
      clearCart: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
