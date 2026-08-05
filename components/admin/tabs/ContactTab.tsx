"use client";

import type { Business } from "@/lib/types";

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-navy/70">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-navy/15 px-4 py-3 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
      />
    </div>
  );
}

export default function ContactTab({
  business,
  onChange,
}: {
  business: Business;
  onChange: (business: Business) => void;
}) {
  const set = <K extends keyof Business>(key: K, value: Business[K]) =>
    onChange({ ...business, [key]: value });

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-navy/10 bg-white p-6">
        <h3 className="mb-5 font-heading text-sm font-bold uppercase tracking-wide text-navy/50">
          İletişim Bilgileri
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Telefon" value={business.phone} onChange={(v) => set("phone", v)} />
          <Field
            label="WhatsApp Numarası (90XXXXXXXXXX)"
            value={business.whatsapp}
            onChange={(v) => set("whatsapp", v)}
          />
          <Field label="E-posta" value={business.email} onChange={(v) => set("email", v)} type="email" />
          <Field label="İlçe / Bölge" value={business.district} onChange={(v) => set("district", v)} />
          <div className="sm:col-span-2">
            <Field label="Açık Adres" value={business.address} onChange={(v) => set("address", v)} />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-navy/10 bg-white p-6">
        <h3 className="mb-5 font-heading text-sm font-bold uppercase tracking-wide text-navy/50">
          Harita Koordinatları
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Enlem (Latitude)"
            value={business.lat}
            type="number"
            onChange={(v) => set("lat", Number(v))}
          />
          <Field
            label="Boylam (Longitude)"
            value={business.lng}
            type="number"
            onChange={(v) => set("lng", Number(v))}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-navy/10 bg-white p-6">
        <h3 className="mb-5 font-heading text-sm font-bold uppercase tracking-wide text-navy/50">
          Sosyal Medya
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Instagram URL" value={business.instagram} onChange={(v) => set("instagram", v)} />
          <Field
            label="Google Puanı"
            value={business.rating}
            type="number"
            onChange={(v) => set("rating", Number(v))}
          />
          <Field
            label="Değerlendirme Sayısı"
            value={business.reviewCount}
            type="number"
            onChange={(v) => set("reviewCount", Number(v))}
          />
        </div>
      </div>
    </div>
  );
}
