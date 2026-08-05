"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Package,
  MapPin,
  User,
  LogOut,
  Plus,
  Trash2,
  LogIn,
} from "lucide-react";
import Container from "@/components/Container";
import { useAuthStore } from "@/store/useAuthStore";
import { formatPrice } from "@/lib/utils";
import type { Address } from "@/lib/types";

const TABS = [
  { id: "orders", label: "Siparişlerim", icon: Package },
  { id: "addresses", label: "Adreslerim", icon: MapPin },
  { id: "account", label: "Hesap Bilgilerim", icon: User },
];

export default function ProfilPage() {
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState("orders");
  const user = useAuthStore((s) => s.user);
  const orders = useAuthStore((s) => s.orders);
  const addresses = useAuthStore((s) => s.addresses);
  const addAddress = useAuthStore((s) => s.addAddress);
  const removeAddress = useAuthStore((s) => s.removeAddress);
  const logout = useAuthStore((s) => s.logout);

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [label, setLabel] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [addressLine, setAddressLine] = useState("");

  useEffect(() => setMounted(true), []);

  const handleAddAddress = (e: FormEvent) => {
    e.preventDefault();
    const newAddress: Address = {
      id: `addr-${Date.now()}`,
      label,
      fullName,
      phone,
      district,
      addressLine,
    };
    addAddress(newAddress);
    setLabel("");
    setFullName("");
    setPhone("");
    setDistrict("");
    setAddressLine("");
    setShowAddressForm(false);
  };

  if (!mounted) return null;

  if (!user) {
    return (
      <Container className="flex flex-col items-center gap-4 py-24 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy/5 text-navy/30">
          <User size={30} />
        </span>
        <h1 className="font-heading text-2xl font-extrabold text-navy">Hesabınıza Giriş Yapın</h1>
        <p className="max-w-sm text-sm text-navy/60">
          Siparişlerinizi ve adreslerinizi görmek için giriş yapmanız gerekiyor.
        </p>
        <Link
          href="/giris/"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark"
        >
          <LogIn size={16} />
          Giriş Yap
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-10 md:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-navy">Merhaba, {user.name}</h1>
          <p className="mt-1 text-sm text-navy/55">{user.email}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-full border border-navy/15 px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy/5"
        >
          <LogOut size={16} />
          Çıkış Yap
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <div className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  tab === t.id ? "bg-navy text-white" : "text-navy/70 hover:bg-navy/5"
                }`}
              >
                <Icon size={17} />
                {t.label}
              </button>
            );
          })}
        </div>

        <div>
          {tab === "orders" && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <p className="rounded-2xl border border-navy/10 p-8 text-center text-sm text-navy/60">
                  Henüz bir siparişiniz bulunmuyor.
                </p>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="rounded-2xl border border-navy/10 bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-heading text-sm font-bold text-navy">#{order.id}</p>
                        <p className="text-xs text-navy/50">{order.date}</p>
                      </div>
                      <span className="rounded-full bg-green/15 px-3 py-1 text-xs font-bold text-green-dark">
                        {order.status}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1 border-t border-navy/10 pt-3 text-sm text-navy/70">
                      {order.items.map((item) => (
                        <li key={item.productId} className="flex justify-between">
                          <span>
                            {item.name} × {item.qty}
                          </span>
                          <span>{formatPrice(item.qty * item.price)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex justify-between border-t border-navy/10 pt-3">
                      <span className="font-heading text-sm font-bold text-navy">Toplam</span>
                      <span className="font-heading text-sm font-extrabold text-navy">
                        {formatPrice(order.total)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === "addresses" && (
            <div className="space-y-4">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-navy/10 bg-white p-5"
                >
                  <div>
                    <p className="font-heading text-sm font-bold text-navy">{addr.label}</p>
                    <p className="mt-1 text-sm text-navy/70">
                      {addr.fullName} · {addr.phone}
                    </p>
                    <p className="text-sm text-navy/60">
                      {addr.addressLine}, {addr.district}
                    </p>
                  </div>
                  <button
                    onClick={() => removeAddress(addr.id)}
                    aria-label="Adresi Sil"
                    className="text-navy/40 transition hover:text-red"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}

              {showAddressForm ? (
                <form
                  onSubmit={handleAddAddress}
                  className="space-y-3 rounded-2xl border border-navy/10 bg-white p-5"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      required
                      placeholder="Adres Başlığı (Ev, İş vb.)"
                      value={label}
                      onChange={(e) => setLabel(e.target.value)}
                      className="rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
                    />
                    <input
                      required
                      placeholder="Ad Soyad"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Telefon"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
                    />
                    <input
                      required
                      placeholder="İlçe / Semt"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
                    />
                    <textarea
                      required
                      placeholder="Açık Adres"
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      className="rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20 sm:col-span-2"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="rounded-full bg-red px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-dark"
                    >
                      Kaydet
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="rounded-full border border-navy/15 px-6 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy/5"
                    >
                      Vazgeç
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  onClick={() => setShowAddressForm(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-navy/20 py-4 text-sm font-semibold text-navy/60 transition hover:border-red hover:text-red"
                >
                  <Plus size={16} />
                  Yeni Adres Ekle
                </button>
              )}
            </div>
          )}

          {tab === "account" && (
            <div className="space-y-3 rounded-2xl border border-navy/10 bg-white p-6">
              <div className="flex justify-between border-b border-navy/10 pb-3 text-sm">
                <span className="text-navy/55">Ad Soyad</span>
                <span className="font-semibold text-navy">{user.name}</span>
              </div>
              <div className="flex justify-between border-b border-navy/10 pb-3 text-sm">
                <span className="text-navy/55">E-posta</span>
                <span className="font-semibold text-navy">{user.email}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-navy/55">Telefon</span>
                <span className="font-semibold text-navy">{user.phone || "—"}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
