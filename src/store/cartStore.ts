import { create } from 'zustand';
import { useMemo } from 'react';
import {
  buildFallbackProduct,
  getCatalogProduct,
  type CatalogProduct,
} from '../utils/productCatalog';

export interface CartLine {
  product: CatalogProduct;
  qty: number;
}

interface CartState {
  items: Record<string, number>;
  totalCount: number;
  add: (id: string, qty?: number) => void;
  remove: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  getQty: (id: string) => number;
  getLines: () => CartLine[];
  getSubtotal: () => number;
}

function recalc(items: Record<string, number>) {
  return Object.values(items).reduce((sum, n) => sum + n, 0);
}

export const useCartStore = create<CartState>((set, get) => ({
  items: {},
  totalCount: 0,

  add: (id, qty = 1) => {
    set((state) => {
      const current = state.items[id] ?? 0;
      const items = { ...state.items, [id]: current + qty };
      return { items, totalCount: recalc(items) };
    });
  },

  remove: (id, qty = 1) => {
    set((state) => {
      const current = state.items[id] ?? 0;
      const next = Math.max(0, current - qty);
      const items = { ...state.items };
      if (next === 0) delete items[id];
      else items[id] = next;
      return { items, totalCount: recalc(items) };
    });
  },

  setQty: (id, qty) => {
    set((state) => {
      const items = { ...state.items };
      if (qty <= 0) delete items[id];
      else items[id] = qty;
      return { items, totalCount: recalc(items) };
    });
  },

  clear: () => set({ items: {}, totalCount: 0 }),

  getQty: (id) => get().items[id] ?? 0,

  getLines: () => {
    const { items } = get();
    return Object.entries(items).map(([id, qty]) => ({
      product: getCatalogProduct(id) ?? buildFallbackProduct(id),
      qty,
    }));
  },

  getSubtotal: () => {
    return get()
      .getLines()
      .reduce((sum, line) => sum + line.product.price * line.qty, 0);
  },
}));

// Subscribe to a single product — rest of the feed won't re-render
export function useCartQuantity(productId: string): number {
  return useCartStore((s) => s.items[productId] ?? 0);
}

export function useCartTotal(): number {
  return useCartStore((s) => s.totalCount);
}

export function useCartLines(): CartLine[] {
  const items = useCartStore((s) => s.items);
  return useMemo(
    () =>
      Object.entries(items).map(([id, qty]) => ({
        product: getCatalogProduct(id) ?? buildFallbackProduct(id),
        qty,
      })),
    [items],
  );
}

export function useCartSubtotal(): number {
  const lines = useCartLines();
  return lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
}
