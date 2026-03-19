"use client";

import { baseProducts } from "@/data/products";
import type { Product } from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type CatalogState = {
  customProducts: Product[];
  overridesById: Record<string, Partial<Product>>;
  deletedIds: Record<string, true>;
  upsertCustom: (product: Product) => void;
  setOverride: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  restoreProduct: (id: string) => void;
  resetAll: () => void;
};

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set) => ({
      customProducts: [],
      overridesById: {},
      deletedIds: {},
      upsertCustom: (product) =>
        set((state) => {
          const exists = state.customProducts.some((p) => p.id === product.id);
          return {
            customProducts: exists
              ? state.customProducts.map((p) => (p.id === product.id ? product : p))
              : [product, ...state.customProducts],
          };
        }),
      setOverride: (id, patch) =>
        set((state) => ({
          overridesById: { ...state.overridesById, [id]: { ...(state.overridesById[id] ?? {}), ...patch } },
        })),
      deleteProduct: (id) => set((state) => ({ deletedIds: { ...state.deletedIds, [id]: true } })),
      restoreProduct: (id) =>
        set((state) => {
          const { [id]: _, ...rest } = state.deletedIds;
          return { deletedIds: rest };
        }),
      resetAll: () => set({ customProducts: [], overridesById: {}, deletedIds: {} }),
    }),
    {
      name: "buri.catalog",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);

export function getAllProducts(state: Pick<CatalogState, "customProducts" | "overridesById" | "deletedIds">) {
  const deleted = state.deletedIds ?? {};
  const overrides = state.overridesById ?? {};

  const base = baseProducts
    .filter((p) => !deleted[p.id])
    .map((p) => ({ ...p, ...(overrides[p.id] ?? {}) }));

  const custom = (state.customProducts ?? []).filter((p) => !deleted[p.id]).map((p) => ({ ...p, ...(overrides[p.id] ?? {}) }));

  const seen = new Set<string>();
  const merged: Product[] = [];
  for (const p of [...custom, ...base]) {
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    merged.push(p);
  }

  return merged;
}

export function getProductById(
  state: Pick<CatalogState, "customProducts" | "overridesById" | "deletedIds">,
  id: string,
) {
  const all = getAllProducts(state);
  return all.find((p) => p.id === id) ?? null;
}

