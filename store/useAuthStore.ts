"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Address, Order } from "@/lib/types";

interface User {
  name: string;
  email: string;
  phone: string;
}

interface AuthState {
  user: User | null;
  addresses: Address[];
  orders: Order[];
  login: (email: string, name?: string) => void;
  register: (user: User) => void;
  logout: () => void;
  addAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
  addOrder: (order: Order) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      addresses: [],
      orders: [],
      login: (email, name) =>
        set({ user: { name: name || email.split("@")[0], email, phone: "" } }),
      register: (user) => set({ user }),
      logout: () => set({ user: null }),
      addAddress: (address) =>
        set((state) => ({ addresses: [...state.addresses, address] })),
      removeAddress: (id) =>
        set((state) => ({ addresses: state.addresses.filter((a) => a.id !== id) })),
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
    }),
    {
      name: "grandeflowers-auth",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
