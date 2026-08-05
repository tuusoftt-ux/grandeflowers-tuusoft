"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Minus, Plus, ShoppingBag, ChevronRight, CheckCircle2, Truck, ShieldCheck } from "lucide-react";
import Container from "./Container";
import ProductCard from "./ProductCard";
import { useContentStore } from "@/store/useContentStore";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";

export default function ProductDetailClient({ productId }: { productId: string }) {
  const content = useContentStore((s) => s.content);
  const addItem = useCartStore((s) => s.addItem);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = content.products.find((p) => p.id === productId);
  const category = content.categories.find((c) => c.id === product?.category);
  const related = content.products
    .filter((p) => p.category === product?.category && p.id !== productId)
    .slice(0, 4);

  if (!product) {
    notFound();
  }

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      qty,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <Container className="py-8 md:py-12">
      <nav className="mb-6 flex items-center gap-1.5 text-xs text-navy/50">
        <Link href="/" className="hover:text-red">Anasayfa</Link>
        <ChevronRight size={13} />
        <Link href="/urunler/" className="hover:text-red">Ürünler</Link>
        <ChevronRight size={13} />
        <span className="text-navy">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <div className="shimmer-border relative aspect-square overflow-hidden rounded-2xl bg-navy/5">
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-md bg-red px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                {product.badge}
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  onClick={() => setActiveImage(i)}
                  className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 transition ${
                    activeImage === i ? "border-red" : "border-transparent"
                  }`}
                >
                  <Image src={img} alt={`${product.name} görsel ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          {category && (
            <span className="font-heading text-xs font-bold uppercase tracking-wide text-green-dark">
              {category.name}
            </span>
          )}
          <h1 className="mt-2 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
            {product.name}
          </h1>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-heading text-3xl font-extrabold text-navy">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-base text-navy/40 line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-navy/70">{product.description}</p>

          <div className="mt-7 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-navy/15">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Azalt"
                className="flex h-11 w-11 items-center justify-center text-navy transition hover:text-red"
              >
                <Minus size={16} />
              </button>
              <span className="w-8 text-center font-heading text-sm font-bold text-navy">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="Artır"
                className="flex h-11 w-11 items-center justify-center text-navy transition hover:text-red"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={handleAdd}
              disabled={!product.inStock}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-red py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              {added ? (
                <>
                  <CheckCircle2 size={18} />
                  Sepete Eklendi
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  {product.inStock ? "Sepete Ekle" : "Stokta Yok"}
                </>
              )}
            </button>
          </div>

          {added && (
            <Link
              href="/sepet/"
              className="animate-fade-in-up mt-3 text-center text-sm font-semibold text-red hover:text-red-dark"
            >
              Sepete git ve ödemeyi tamamla →
            </Link>
          )}

          <div className="mt-8 space-y-3 border-t border-navy/10 pt-6">
            <div className="flex items-center gap-3 text-sm text-navy/70">
              <Truck size={18} className="shrink-0 text-green-dark" />
              Fatih ve çevresine aynı gün teslimat imkânı
            </div>
            <div className="flex items-center gap-3 text-sm text-navy/70">
              <ShieldCheck size={18} className="shrink-0 text-green-dark" />
              Elle hazırlanan, taze ve özenli paketleme
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-navy/10 pt-10">
          <h2 className="font-heading text-2xl font-extrabold text-navy">Benzer Ürünler</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
