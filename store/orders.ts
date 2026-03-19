"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Order } from "@/types";

type OrdersState = {
  orders: Order[];
  addOrder: (order: Order) => void;
  clearOrders: () => void;
};

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: "buri.orders",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);

