"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import Container from "@/components/Container";
import { useAuthStore } from "@/store/useAuthStore";
import { useContentStore } from "@/store/useContentStore";
import { formatPrice } from "@/lib/utils";

export default function BasariliPage() {
  const [mounted, setMounted] = useState(false);
  const orders = useAuthStore((s) => s.orders);
  const business = useContentStore((s) => s.content.business);
  const lastOrder = orders[0];

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <Container className="flex flex-col items-center py-16 text-center md:py-20">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-green/15 text-green-dark">
        <CheckCircle2 size={40} />
      </span>
      <h1 className="mt-6 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
        Siparişiniz Alındı
      </h1>
      <p className="mt-3 max-w-md text-sm text-navy/60">
        Teşekkür ederiz! Siparişinizi en kısa sürede hazırlayıp bilgilendireceğiz. Sorularınız
        için bize telefon veya WhatsApp&apos;tan ulaşabilirsiniz.
      </p>

      {lastOrder && (
        <div className="mt-8 w-full max-w-md space-y-3 rounded-2xl border border-navy/10 bg-white p-6 text-left">
          <div className="flex justify-between text-sm">
            <span className="text-navy/55">Sipariş No</span>
            <span className="font-heading font-bold text-navy">{lastOrder.id}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-navy/55">Tarih</span>
            <span className="font-semibold text-navy">{lastOrder.date}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-navy/55">Ürün Sayısı</span>
            <span className="font-semibold text-navy">{lastOrder.items.length}</span>
          </div>
          <div className="flex justify-between border-t border-navy/10 pt-3 text-sm">
            <span className="font-heading font-bold text-navy">Toplam</span>
            <span className="font-heading text-lg font-extrabold text-navy">
              {formatPrice(lastOrder.total)}
            </span>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark"
        >
          Anasayfaya Dön
        </Link>
        <a
          href={business.phoneHref}
          className="inline-flex items-center gap-2 rounded-full border-2 border-navy px-7 py-3.5 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
        >
          <Phone size={16} />
          Bizi Arayın
        </a>
      </div>
    </Container>
  );
}
