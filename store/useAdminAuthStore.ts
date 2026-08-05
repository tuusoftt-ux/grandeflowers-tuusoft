"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface AdminAuthState {
  isAuthed: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const ADMIN_PASSWORDS = ["admin", "123456"];

export const useAdminAuthStore = create<AdminAuthState>()(
  persist(
    (set) => ({
      isAuthed: false,
      login: (password) => {
        const ok = ADMIN_PASSWORDS.includes(password);
        if (ok) set({ isAuthed: true });
        return ok;
      },
      logout: () => set({ isAuthed: false }),
    }),
    {
      name: "grandeflowers-admin-auth",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
