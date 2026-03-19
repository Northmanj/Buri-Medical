"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartLine } from "@/types";

type CartState = {
  lines: CartLine[];
  add: (productId: string, quantity?: number) => void;
  remove: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
};

function clampInt(n: number, min: number, max: number) {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.trunc(n)));
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (productId, quantity = 1) =>
        set((state) => {
          const qty = clampInt(quantity, 1, 999);
          const existing = state.lines.find((l) => l.productId === productId);
          if (!existing) return { lines: [...state.lines, { productId, quantity: qty }] };
          return {
            lines: state.lines.map((l) =>
              l.productId === productId ? { ...l, quantity: clampInt(l.quantity + qty, 1, 999) } : l,
            ),
          };
        }),
      remove: (productId) =>
        set((state) => ({ lines: state.lines.filter((l) => l.productId !== productId) })),
      setQuantity: (productId, quantity) =>
        set((state) => {
          const qty = clampInt(quantity, 1, 999);
          return {
            lines: state.lines.map((l) => (l.productId === productId ? { ...l, quantity: qty } : l)),
          };
        }),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "buri.cart",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);

export function getCartCount(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

