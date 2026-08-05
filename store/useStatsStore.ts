"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface StatsState {
  pageViews: number;
  whatsappClicks: number;
  callClicks: number;
  weeklyViews: number[];
  trackPageView: () => void;
  trackWhatsapp: () => void;
  trackCall: () => void;
}

const dayIndex = () => (new Date().getDay() + 6) % 7;

export const useStatsStore = create<StatsState>()(
  persist(
    (set) => ({
      pageViews: 0,
      whatsappClicks: 0,
      callClicks: 0,
      weeklyViews: [0, 0, 0, 0, 0, 0, 0],
      trackPageView: () =>
        set((state) => {
          const weeklyViews = [...state.weeklyViews];
          weeklyViews[dayIndex()] += 1;
          return { pageViews: state.pageViews + 1, weeklyViews };
        }),
      trackWhatsapp: () => set((state) => ({ whatsappClicks: state.whatsappClicks + 1 })),
      trackCall: () => set((state) => ({ callClicks: state.callClicks + 1 })),
    }),
    {
      name: "grandeflowers-stats",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
