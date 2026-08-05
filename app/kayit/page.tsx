"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserPlus, Mail, Lock, User, Phone } from "lucide-react";
import Container from "@/components/Container";
import { useAuthStore } from "@/store/useAuthStore";

export default function KayitPage() {
  const router = useRouter();
  const register = useAuthStore((s) => s.register);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    window.setTimeout(() => {
      register({ name, email, phone });
      setIsSubmitting(false);
      router.push("/profil/");
    }, 500);
  };

  return (
    <Container className="flex items-center justify-center py-16 md:py-20">
      <div className="w-full max-w-sm rounded-2xl border border-navy/10 bg-white p-7 shadow-sm sm:p-8">
        <div className="mb-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red/10 text-red">
            <UserPlus size={22} />
          </span>
          <h1 className="mt-4 font-heading text-2xl font-extrabold text-navy">Kayıt Ol</h1>
          <p className="mt-1 text-sm text-navy/55">Yeni bir hesap oluşturun</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-navy/70">Ad Soyad</label>
            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/35" />
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-navy/15 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-navy/70">E-posta</label>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/35" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-navy/15 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-navy/70">Telefon</label>
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/35" />
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05XX XXX XX XX"
                className="w-full rounded-xl border border-navy/15 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-navy/70">Şifre</label>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/35" />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-navy/15 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-red py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Hesap oluşturuluyor..." : "Kayıt Ol"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-navy/60">
          Zaten hesabınız var mı?{" "}
          <Link href="/giris/" className="font-semibold text-red hover:text-red-dark">
            Giriş Yap
          </Link>
        </p>
      </div>
    </Container>
  );
}
