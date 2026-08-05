"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import defaultContent from "@/data/content.json";
import type { SiteContent, Product, Review } from "@/lib/types";

interface ContentState {
  content: SiteContent;
  setBusiness: (business: SiteContent["business"]) => void;
  setHero: (hero: SiteContent["hero"]) => void;
  setProducts: (products: Product[]) => void;
  upsertProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  setReviews: (reviews: Review[]) => void;
  addReview: (review: Review) => void;
  deleteReview: (index: number) => void;
  resetToDefault: () => void;
}

export const useContentStore = create<ContentState>()(
  persist(
    (set) => ({
      content: defaultContent as SiteContent,
      setBusiness: (business) =>
        set((state) => ({ content: { ...state.content, business } })),
      setHero: (hero) => set((state) => ({ content: { ...state.content, hero } })),
      setProducts: (products) =>
        set((state) => ({ content: { ...state.content, products } })),
      upsertProduct: (product) =>
        set((state) => {
          const exists = state.content.products.some((p) => p.id === product.id);
          const products = exists
            ? state.content.products.map((p) => (p.id === product.id ? product : p))
            : [...state.content.products, product];
          return { content: { ...state.content, products } };
        }),
      deleteProduct: (id) =>
        set((state) => ({
          content: {
            ...state.content,
            products: state.content.products.filter((p) => p.id !== id),
          },
        })),
      setReviews: (reviews) =>
        set((state) => ({ content: { ...state.content, reviews } })),
      addReview: (review) =>
        set((state) => ({
          content: { ...state.content, reviews: [review, ...state.content.reviews] },
        })),
      deleteReview: (index) =>
        set((state) => ({
          content: {
            ...state.content,
            reviews: state.content.reviews.filter((_, i) => i !== index),
          },
        })),
      resetToDefault: () => set({ content: defaultContent as SiteContent }),
    }),
    {
      name: "grandeflowers-content",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
