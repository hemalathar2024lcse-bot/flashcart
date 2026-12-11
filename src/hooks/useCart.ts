import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Product } from '../types';

export interface CartItem {
  product: Product;
  qty: number;
}

const KEY = 'flashcart:cart';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable – cart still works in memory */
    }
  }, [items]);

  const add = useCallback((product: Product) => {
    setItems((prev) => {
      const found = prev.find((i) => i.product.id === product.id);
      return found
        ? prev.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { product, qty: 1 }];
    });
  }, []);

  /** Adds each product once; products already in the cart keep their quantity. */
  const ensure = useCallback((list: Product[]) => {
    setItems((prev) => {
      const next = [...prev];
      for (const product of list) {
        if (!next.some((i) => i.product.id === product.id)) next.push({ product, qty: 1 });
      }
      return next;
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.product.id !== id)
        : prev.map((i) => (i.product.id === id ? { ...i, qty } : i))
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const { count, total } = useMemo(
    () => ({
      count: items.reduce((s, i) => s + i.qty, 0),
      total: items.reduce((s, i) => s + i.qty * i.product.price, 0),
    }),
    [items]
  );

  const qtyOf = useCallback(
    (id: string) => items.find((i) => i.product.id === id)?.qty ?? 0,
    [items]
  );

  return { items, add, ensure, setQty, clear, count, total, qtyOf };
}
