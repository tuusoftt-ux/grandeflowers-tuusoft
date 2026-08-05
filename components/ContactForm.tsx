"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isSent) return;
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setName("");
      setPhone("");
      setMessage("");
    }, 900);
  };

  if (isSent) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-green/30 bg-green/10 p-10 text-center">
        <CheckCircle2 size={40} className="text-green-dark" />
        <p className="font-heading text-lg font-bold text-navy">Mesajınız Alındı</p>
        <p className="max-w-xs text-sm text-navy/60">
          En kısa sürede size dönüş yapacağız. Acil talepleriniz için WhatsApp&apos;tan da
          ulaşabilirsiniz.
        </p>
        <button
          onClick={() => setIsSent(false)}
          className="mt-2 font-heading text-sm font-bold text-red hover:text-red-dark"
        >
          Yeni mesaj gönder
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-navy/10 p-5 sm:p-6">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-navy/70">
          Ad Soyad
        </label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Adınız ve soyadınız"
          className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm text-navy outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
        />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-navy/70">
          Telefon
        </label>
        <input
          id="phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="05XX XXX XX XX"
          className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm text-navy outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-navy/70">
          Mesajınız
        </label>
        <textarea
          id="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Nasıl yardımcı olabiliriz?"
          className="w-full resize-none rounded-xl border border-navy/15 px-4 py-3 text-sm text-navy outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white transition hover:bg-navy-light disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          "Gönderiliyor..."
        ) : (
          <>
            <Send size={16} />
            Mesaj Gönder
          </>
        )}
      </button>
    </form>
  );
}
