"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition hover:shadow-lg">
      <Link href={`/urunler/${product.id}/`} className="relative block aspect-[4/5] overflow-hidden bg-navy/5">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-md bg-red px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute inset-0 flex items-center justify-center bg-navy/60 text-sm font-bold text-white">
            Stokta Yok
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link href={`/urunler/${product.id}/`}>
          <h3 className="font-heading text-sm font-bold text-navy line-clamp-1">{product.name}</h3>
        </Link>
        <p className="line-clamp-2 text-xs leading-relaxed text-navy/60">{product.shortDescription}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-base font-extrabold text-navy">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-xs text-navy/40 line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <button
            onClick={() =>
              addItem({
                productId: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                qty: 1,
              })
            }
            disabled={!product.inStock}
            aria-label="Sepete Ekle"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white transition hover:bg-red disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
