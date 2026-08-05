"use client";

import { useState } from "react";
import { Plus, Trash2, Star } from "lucide-react";
import type { Review } from "@/lib/types";

export default function ReviewsTab({
  reviews,
  onChange,
}: {
  reviews: Review[];
  onChange: (reviews: Review[]) => void;
}) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [showForm, setShowForm] = useState(false);

  const handleAdd = () => {
    if (!name || !text) return;
    onChange([{ name, text, rating, date: "Yeni" }, ...reviews]);
    setName("");
    setText("");
    setRating(5);
    setShowForm(false);
  };

  const handleDelete = (index: number) => {
    onChange(reviews.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-navy/50">
          Müşteri Yorumları ({reviews.length})
        </h3>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-xs font-bold text-white transition hover:bg-navy-light"
        >
          <Plus size={15} />
          Yeni Ekle
        </button>
      </div>

      {showForm && (
        <div className="space-y-4 rounded-2xl border-2 border-red/30 bg-red/5 p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-navy/70">Müşteri Adı</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-navy/15 bg-white px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-navy/70">Yıldız</label>
              <div className="flex items-center gap-1 pt-2.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => setRating(n)}>
                    <Star
                      size={22}
                      className={n <= rating ? "fill-red text-red" : "fill-transparent text-navy/20"}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-navy/70">Yorum</label>
              <textarea
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full resize-none rounded-lg border border-navy/15 bg-white px-4 py-3 text-sm outline-none focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
          </div>
          <button
            onClick={handleAdd}
            disabled={!name || !text}
            className="rounded-full bg-red px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            Yorumu Ekle
          </button>
        </div>
      )}

      <div className="space-y-3">
        {reviews.map((review, i) => (
          <div key={i} className="flex items-start justify-between gap-4 rounded-2xl border border-navy/10 bg-white p-5">
            <div>
              <div className="flex items-center gap-2">
                <p className="font-heading text-sm font-bold text-navy">{review.name}</p>
                <span className="text-xs text-navy/40">{review.date}</span>
              </div>
              <div className="mt-1 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star
                    key={si}
                    size={13}
                    className={si < review.rating ? "fill-red text-red" : "fill-transparent text-navy/20"}
                  />
                ))}
              </div>
              <p className="mt-2 text-sm text-navy/70">{review.text}</p>
            </div>
            <button
              onClick={() => handleDelete(i)}
              aria-label="Yorumu Sil"
              className="shrink-0 text-navy/40 transition hover:text-red"
            >
              <Trash2 size={17} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
