"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Truck, Landmark, CreditCard, Lock, ShieldCheck, ArrowRight, ArrowLeft } from "lucide-react";
import Container from "@/components/Container";
import { useCartStore } from "@/store/useCartStore";
import { useAuthStore } from "@/store/useAuthStore";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/lib/types";

type PaymentMethod = "kapida" | "havale" | "kart";

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; description: string; icon: typeof Truck }[] = [
  { id: "kapida", label: "Kapıda Ödeme", description: "Siparişinizi teslim alırken nakit veya kartla ödeyin.", icon: Truck },
  { id: "havale", label: "Banka Havalesi / EFT", description: "Sipariş sonrası verilecek hesaba havale yapın.", icon: Landmark },
  { id: "kart", label: "Kredi Kartı ile Öde (Iyzico)", description: "Güvenli ödeme sayfasına yönlendirilirsiniz.", icon: CreditCard },
];

export default function OdemePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const addOrder = useAuthStore((s) => s.addOrder);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [note, setNote] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("kapida");
  const [showCardRedirect, setShowCardRedirect] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => setMounted(true), []);

  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  const finalizeOrder = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    window.setTimeout(() => {
      const order: Order = {
        id: `GF${Date.now().toString().slice(-8)}`,
        date: new Date().toLocaleDateString("tr-TR"),
        items,
        total,
        paymentMethod: method,
        status: "Hazırlanıyor",
        address: `${addressLine}, ${district}`,
      };
      addOrder(order);
      clear();
      setIsSubmitting(false);
      router.push("/basarili/");
    }, 900);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (method === "kart" && !showCardRedirect) {
      setShowCardRedirect(true);
      return;
    }
    finalizeOrder();
  };

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <Container className="flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-heading text-2xl font-extrabold text-navy">Sepetiniz Boş</h1>
        <p className="text-sm text-navy/60">Ödeme adımına geçmek için sepetinizde ürün olmalı.</p>
        <Link
          href="/urunler/"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 text-sm font-bold text-white"
        >
          Ürünleri İncele
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-10 md:py-14">
      <h1 className="mb-8 font-heading text-3xl font-extrabold text-navy sm:text-4xl">Ödeme</h1>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
        {showCardRedirect ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-navy/10 bg-white p-10 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy/5 text-navy">
              <Lock size={28} />
            </span>
            <h2 className="font-heading text-xl font-bold text-navy">
              Güvenli ödeme sayfasına yönlendiriliyorsunuz (Iyzico)
            </h2>
            <p className="max-w-sm text-sm text-navy/60">
              Kart bilgileriniz bu site üzerinde değil, doğrudan Iyzico&apos;nun güvenli ödeme
              altyapısında alınacaktır. Devam etmek için sipariş özetinizi onaylayın.
            </p>
            <div className="mt-2 flex w-full max-w-xs items-center justify-between rounded-xl bg-cream px-4 py-3 text-sm">
              <span className="text-navy/60">Ödenecek Tutar</span>
              <span className="font-heading font-extrabold text-navy">{formatPrice(total)}</span>
            </div>
            <div className="mt-3 flex w-full max-w-xs flex-col gap-2.5">
              <button
                onClick={finalizeOrder}
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 rounded-full bg-red py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Yönlendiriliyor..." : "Ödemeyi Onayla"}
              </button>
              <button
                onClick={() => setShowCardRedirect(false)}
                className="flex items-center justify-center gap-2 rounded-full border border-navy/15 py-3 text-sm font-semibold text-navy transition hover:bg-navy/5"
              >
                <ArrowLeft size={15} />
                Geri Dön
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="rounded-2xl border border-navy/10 bg-white p-5 sm:p-6">
              <h2 className="mb-4 font-heading text-base font-bold text-navy">Teslimat Bilgileri</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-navy/70">Ad Soyad</label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy/70">Telefon</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05XX XXX XX XX"
                    className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy/70">İlçe / Semt</label>
                  <input
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Örn: Fatih"
                    className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-navy/70">Açık Adres</label>
                  <textarea
                    required
                    rows={2}
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    className="w-full resize-none rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-navy/70">
                    Sipariş Notu (İsteğe Bağlı)
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Kart üzerine yazılacak mesaj, teslimat saati tercihi vb."
                    className="w-full resize-none rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-white p-5 sm:p-6">
              <h2 className="mb-4 font-heading text-base font-bold text-navy">Ödeme Yöntemi</h2>
              <div className="space-y-3">
                {PAYMENT_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isActive = method === option.id;
                  return (
                    <button
                      type="button"
                      key={option.id}
                      onClick={() => setMethod(option.id)}
                      className={`flex w-full items-start gap-3 rounded-xl border-2 p-4 text-left transition ${
                        isActive ? "border-red bg-red/5" : "border-navy/10 hover:border-navy/25"
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                          isActive ? "bg-red text-white" : "bg-navy/5 text-navy/60"
                        }`}
                      >
                        <Icon size={18} />
                      </span>
                      <span className="flex-1">
                        <span className="block font-heading text-sm font-bold text-navy">
                          {option.label}
                        </span>
                        <span className="block text-xs text-navy/55">{option.description}</span>
                      </span>
                      <span
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                          isActive ? "border-red" : "border-navy/20"
                        }`}
                      >
                        {isActive && <span className="h-2.5 w-2.5 rounded-full bg-red" />}
                      </span>
                    </button>
                  );
                })}
              </div>
              {method === "havale" && (
                <div className="mt-4 rounded-xl bg-cream p-4 text-sm text-navy/70">
                  <p className="font-semibold text-navy">Örnek IBAN</p>
                  <p className="mt-1 font-mono text-xs">TR00 0000 0000 0000 0000 0000 00</p>
                  <p className="mt-2 text-xs">
                    Sipariş onayından sonra size özel açıklama ile transfer bilgileri WhatsApp
                    üzerinden iletilecektir.
                  </p>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-red py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark disabled:cursor-not-allowed disabled:opacity-60 lg:hidden"
            >
              {isSubmitting ? "İşleniyor..." : "Siparişi Tamamla"}
              <ArrowRight size={16} />
            </button>
          </form>
        )}

        <div className="h-fit space-y-5 rounded-2xl border border-navy/10 bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-navy">Sipariş Özeti</h2>
          <ul className="space-y-2.5 text-sm">
            {items.map((item) => (
              <li key={item.productId} className="flex justify-between text-navy/70">
                <span className="line-clamp-1 pr-2">
                  {item.name} <span className="text-navy/40">× {item.qty}</span>
                </span>
                <span className="shrink-0 font-semibold text-navy">
                  {formatPrice(item.qty * item.price)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-navy/10 pt-4">
            <span className="font-heading text-base font-bold text-navy">Toplam</span>
            <span className="font-heading text-xl font-extrabold text-navy">{formatPrice(total)}</span>
          </div>
          {!showCardRedirect && (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="hidden w-full items-center justify-center gap-2 rounded-full bg-red py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark disabled:cursor-not-allowed disabled:opacity-60 lg:flex"
            >
              {isSubmitting ? "İşleniyor..." : "Siparişi Tamamla"}
              <ArrowRight size={16} />
            </button>
          )}
          <div className="flex items-center gap-2 text-xs text-navy/45">
            <ShieldCheck size={15} />
            Bilgileriniz yalnızca siparişinizi tamamlamak için kullanılır.
          </div>
        </div>
      </div>
    </Container>
  );
}
