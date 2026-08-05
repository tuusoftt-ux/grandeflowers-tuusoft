"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";

export default function SepetPage() {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((s) => s.items);
  const increment = useCartStore((s) => s.increment);
  const decrement = useCartStore((s) => s.decrement);
  const removeItem = useCartStore((s) => s.removeItem);

  useEffect(() => setMounted(true), []);

  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0);
  const deliveryNote = "Teslimat ücreti sipariş onayı sırasında bölgenize göre belirlenir.";

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <Container className="flex flex-col items-center justify-center gap-4 py-24 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy/5 text-navy/30">
          <ShoppingBag size={30} />
        </span>
        <h1 className="font-heading text-2xl font-extrabold text-navy">Sepetiniz Boş</h1>
        <p className="max-w-sm text-sm text-navy/60">
          Henüz sepetinize ürün eklemediniz. Taze buket ve aranjmanlarımıza göz atın.
        </p>
        <Link
          href="/urunler/"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark"
        >
          Ürünleri İncele
          <ArrowRight size={16} />
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-10 md:py-14">
      <h1 className="mb-8 font-heading text-3xl font-extrabold text-navy sm:text-4xl">Sepetim</h1>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex gap-4 rounded-2xl border border-navy/10 bg-white p-4"
            >
              <Link href={`/urunler/${item.productId}/`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-navy/5">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/urunler/${item.productId}/`}>
                    <h3 className="font-heading text-sm font-bold text-navy hover:text-red">{item.name}</h3>
                  </Link>
                  <button
                    onClick={() => removeItem(item.productId)}
                    aria-label="Ürünü Kaldır"
                    className="text-navy/40 transition hover:text-red"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-navy/15">
                    <button
                      onClick={() => decrement(item.productId)}
                      aria-label="Azalt"
                      className="flex h-9 w-9 items-center justify-center text-navy transition hover:text-red"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-7 text-center font-heading text-sm font-bold text-navy">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => increment(item.productId)}
                      aria-label="Artır"
                      className="flex h-9 w-9 items-center justify-center text-navy transition hover:text-red"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <span className="font-heading text-sm font-extrabold text-navy">
                    {formatPrice(item.qty * item.price)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit space-y-5 rounded-2xl border border-navy/10 bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-navy">Sipariş Özeti</h2>
          <div className="space-y-2 text-sm text-navy/70">
            <div className="flex justify-between">
              <span>Ara Toplam</span>
              <span className="font-semibold text-navy">{formatPrice(total)}</span>
            </div>
            <p className="text-xs text-navy/45">{deliveryNote}</p>
          </div>
          <div className="flex items-center justify-between border-t border-navy/10 pt-4">
            <span className="font-heading text-base font-bold text-navy">Toplam</span>
            <span className="font-heading text-xl font-extrabold text-navy">{formatPrice(total)}</span>
          </div>
          <Link
            href="/odeme/"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-red py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark"
          >
            Ödemeye Geç
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/urunler/"
            className="block text-center text-xs font-semibold text-navy/60 hover:text-red"
          >
            Alışverişe devam et
          </Link>
        </div>
      </div>
    </Container>
  );
}
