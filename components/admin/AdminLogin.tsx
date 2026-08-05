"use client";

import { useState, type FormEvent } from "react";
import { ShieldCheck, Lock } from "lucide-react";
import { useAdminAuthStore } from "@/store/useAdminAuthStore";

export default function AdminLogin() {
  const login = useAdminAuthStore((s) => s.login);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = login(password);
    if (!ok) {
      setError(true);
      window.setTimeout(() => setError(false), 2500);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-cream px-4 py-16">
      <div className="w-full max-w-sm rounded-2xl border border-navy/10 bg-white p-8 shadow-lg">
        <div className="mb-6 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white">
            <ShieldCheck size={26} />
          </span>
          <h1 className="mt-4 font-heading text-2xl font-extrabold text-navy">Yönetim Paneli</h1>
          <p className="mt-1 text-sm text-navy/55">GRANDE FLOWERS içerik yönetimi</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-navy/70">Şifre</label>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/35" />
              <input
                autoFocus
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-navy/15 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-red focus:ring-2 focus:ring-red/20"
              />
            </div>
            {error && <p className="mt-2 text-xs font-medium text-red">Şifre hatalı, tekrar deneyin.</p>}
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-navy py-3.5 text-sm font-bold text-white transition hover:bg-navy-light"
          >
            Giriş Yap
          </button>
        </form>
      </div>
    </div>
  );
}
