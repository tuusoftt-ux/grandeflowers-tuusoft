"use client";

import { create } from "zustand";

interface UiState {
  whatsappOpen: boolean;
  setWhatsappOpen: (open: boolean) => void;
  toggleWhatsapp: () => void;
}

export const useUiStore = create<UiState>()((set) => ({
  whatsappOpen: false,
  setWhatsappOpen: (open) => set({ whatsappOpen: open }),
  toggleWhatsapp: () => set((state) => ({ whatsappOpen: !state.whatsappOpen })),
}));
