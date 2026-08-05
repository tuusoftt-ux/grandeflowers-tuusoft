"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import ImageUploader from "../ImageUploader";
import { formatPrice } from "@/lib/utils";
import type { Product, Category } from "@/lib/types";

const emptyProduct = (categoryId: string): Product => ({
  id: `urun-${Date.now()}`,
  name: "",
  category: categoryId,
  price: 0,
  oldPrice: null,
  shortDescription: "",
  description: "",
  images: [],
  badge: null,
  inStock: true,
});

export default function ProductsTab({
  products,
  categories,
  onChange,
}: {
  products: Product[];
  categories: Category[];
  onChange: (products: Product[]) => void;
}) {
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);

  const startNew = () => {
    setEditing(emptyProduct(categories[0]?.id ?? ""));
    setIsNew(true);
  };

  const startEdit = (product: Product) => {
    setEditing({ ...product });
    setIsNew(false);
  };

  const handleDelete = (id: string) => {
    onChange(products.filter((p) => p.id !== id));
  };

  const handleSaveEdit = () => {
    if (!editing) return;
    if (isNew) {
      onChange([...products, editing]);
    } else {
      onChange(products.map((p) => (p.id === editing.id ? editing : p)));
    }
    setEditing(null);
  };

  const set = <K extends keyof Product>(key: K, value: Product[K]) => {
    if (!editing) return;
    setEditing({ ...editing, [key]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-navy/50">
          Ürünler ({products.length})
        </h3>
        <button
          onClick={startNew}
          className="flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-xs font-bold text-white transition hover:bg-navy-light"
        >
          <Plus size={15} />
          Yeni Ekle
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border-2 border-red/30 bg-red/5 p-6">
          <div className="flex items-center justify-between">
            <h4 className="font-heading text-sm font-bold text-navy">
              {isNew ? "Yeni Ürün" : "Ürünü Düzenle"}
            </h4>
            <button onClick={() => setEditing(null)} className="text-navy/50 hover:text-red">
              <X size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-navy/70">Ürün Adı</label>
              <input
                value={editing.name}
                onChange={(e) => set("name", e.target.value)}
                className="w-full rounded-lg border border-navy/15 bg-white px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-navy/70">Kategori</label>
              <select
                value={editing.category}
                onChange={(e) => set("category", e.target.value)}
                className="w-full rounded-lg border border-navy/15 bg-white px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-navy/70">Fiyat (₺)</label>
              <input
                type="number"
                value={editing.price}
                onChange={(e) => set("price", Number(e.target.value))}
                className="w-full rounded-lg border border-navy/15 bg-white px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-navy/70">
                Etiket (Yeni, Çok Satan vb. - isteğe bağlı)
              </label>
              <input
                value={editing.badge ?? ""}
                onChange={(e) => set("badge", e.target.value || null)}
                className="w-full rounded-lg border border-navy/15 bg-white px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-navy/70">Kısa Açıklama</label>
              <input
                value={editing.shortDescription}
                onChange={(e) => set("shortDescription", e.target.value)}
                className="w-full rounded-lg border border-navy/15 bg-white px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-navy/70">Detaylı Açıklama</label>
              <textarea
                rows={3}
                value={editing.description}
                onChange={(e) => set("description", e.target.value)}
                className="w-full resize-none rounded-lg border border-navy/15 bg-white px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
            <div className="sm:col-span-2">
              <ImageUploader
                label="Ürün Görseli"
                value={editing.images[0] ?? ""}
                onChange={(v) => set("images", [v, ...editing.images.slice(1)])}
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-navy/70 sm:col-span-2">
              <input
                type="checkbox"
                checked={editing.inStock}
                onChange={(e) => set("inStock", e.target.checked)}
                className="h-4 w-4 rounded border-navy/30 text-red focus:ring-red/30"
              />
              Stokta var
            </label>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSaveEdit}
              disabled={!editing.name || !editing.images[0]}
              className="rounded-full bg-red px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              Ürünü Kaydet
            </button>
            <button
              onClick={() => setEditing(null)}
              className="rounded-full border border-navy/15 bg-white px-6 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy/5"
            >
              Vazgeç
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div key={product.id} className="flex gap-3 rounded-2xl border border-navy/10 bg-white p-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-navy/5">
              {product.images[0] && (
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
              )}
            </div>
            <div className="flex-1">
              <p className="font-heading text-sm font-bold text-navy line-clamp-1">{product.name}</p>
              <p className="text-xs text-navy/50">{formatPrice(product.price)}</p>
              <div className="mt-2 flex gap-3">
                <button
                  onClick={() => startEdit(product)}
                  className="flex items-center gap-1 text-xs font-semibold text-navy/60 hover:text-red"
                >
                  <Pencil size={13} />
                  Düzenle
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="flex items-center gap-1 text-xs font-semibold text-navy/60 hover:text-red"
                >
                  <Trash2 size={13} />
                  Sil
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
