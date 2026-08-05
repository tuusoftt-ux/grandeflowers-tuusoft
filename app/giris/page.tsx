"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn, Mail, Lock } from "lucide-react";
import Container from "@/components/Container";
import { useAuthStore } from "@/store/useAuthStore";

export default function GirisPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    window.setTimeout(() => {
      login(email);
      setIsSubmitting(false);
      router.push("/profil/");
    }, 500);
  };

  return (
    <Container className="flex items-center justify-center py-16 md:py-20">
      <div className="w-full max-w-sm rounded-2xl border border-navy/10 bg-white p-7 shadow-sm sm:p-8">
        <div className="mb-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red/10 text-red">
            <LogIn size={22} />
          </span>
          <h1 className="mt-4 font-heading text-2xl font-extrabold text-navy">Giriş Yap</h1>
          <p className="mt-1 text-sm text-navy/55">Hesabınıza giriş yapın</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-navy/70">E-posta</label>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/35" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@eposta.com"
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
            {isSubmitting ? "Giriş yapılıyor..." : "Giriş Yap"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-navy/60">
          Hesabınız yok mu?{" "}
          <Link href="/kayit/" className="font-semibold text-red hover:text-red-dark">
            Kayıt Ol
          </Link>
        </p>
      </div>
    </Container>
  );
}
