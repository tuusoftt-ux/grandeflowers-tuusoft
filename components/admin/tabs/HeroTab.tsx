"use client";

import type { Hero } from "@/lib/types";
import ImageUploader from "../ImageUploader";

function Field({
  label,
  value,
  onChange,
  textarea = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-navy/70">{label}</label>
      {textarea ? (
        <textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full resize-none rounded-lg border border-navy/15 px-4 py-3 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-navy/15 px-4 py-3 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
        />
      )}
    </div>
  );
}

export default function HeroTab({
  hero,
  onChange,
}: {
  hero: Hero;
  onChange: (hero: Hero) => void;
}) {
  const set = <K extends keyof Hero>(key: K, value: Hero[K]) => onChange({ ...hero, [key]: value });

  return (
    <div className="space-y-6 rounded-2xl border border-navy/10 bg-white p-6">
      <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-navy/50">
        Hero &amp; Slogan
      </h3>
      <Field label="Üst Etiket (Eyebrow)" value={hero.eyebrow} onChange={(v) => set("eyebrow", v)} />
      <Field label="Ana Başlık" value={hero.title} onChange={(v) => set("title", v)} textarea />
      <Field label="Alt Slogan" value={hero.subtitle} onChange={(v) => set("subtitle", v)} textarea />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Birincil Buton Metni"
          value={hero.ctaPrimary}
          onChange={(v) => set("ctaPrimary", v)}
        />
        <Field
          label="İkincil Buton Metni"
          value={hero.ctaSecondary}
          onChange={(v) => set("ctaSecondary", v)}
        />
      </div>
      <ImageUploader label="Hero Görseli" value={hero.image} onChange={(v) => set("image", v)} />
    </div>
  );
}
