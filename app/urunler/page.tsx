"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import { useContentStore } from "@/store/useContentStore";
import { cn } from "@/lib/utils";

export default function UrunlerPage() {
  const { products, categories } = useContentStore((s) => s.content);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filtered = useMemo(
    () => (activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory)),
    [products, activeCategory]
  );

  const categoryList = [{ id: "all", name: "Tüm Ürünler" }, ...categories];

  return (
    <Container className="py-10 md:py-14">
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">Ürünler</h1>
        <p className="mt-2 text-sm text-navy/60">
          Buketler, güller, orkideler ve özel gün aranjmanlarından oluşan tüm koleksiyonumuz
        </p>
      </div>

      <button
        onClick={() => setMobileFilterOpen(true)}
        className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl border border-navy/15 py-3 text-sm font-semibold text-navy lg:hidden"
      >
        <SlidersHorizontal size={16} />
        Kategoriye Göre Filtrele
      </button>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-wide text-navy/50">
            Kategoriler
          </h2>
          <ul className="space-y-1">
            {categoryList.map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition",
                    activeCategory === cat.id
                      ? "bg-navy text-white"
                      : "text-navy/70 hover:bg-navy/5"
                  )}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          <p className="mb-5 text-xs font-medium text-navy/50">{filtered.length} ürün listeleniyor</p>
          {filtered.length === 0 ? (
            <p className="rounded-xl border border-navy/10 p-8 text-center text-sm text-navy/60">
              Bu kategoride ürün bulunamadı.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end lg:hidden">
          <div className="absolute inset-0 bg-navy/40" onClick={() => setMobileFilterOpen(false)} />
          <div className="animate-fade-in-up relative w-full rounded-t-3xl bg-white p-5 pb-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-heading text-base font-bold text-navy">Kategoriler</h2>
              <button
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Kapat"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-navy/5"
              >
                <X size={20} />
              </button>
            </div>
            <ul className="space-y-1">
              {categoryList.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setMobileFilterOpen(false);
                    }}
                    className={cn(
                      "w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition",
                      activeCategory === cat.id ? "bg-navy text-white" : "text-navy/70 hover:bg-navy/5"
                    )}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Container>
  );
}
