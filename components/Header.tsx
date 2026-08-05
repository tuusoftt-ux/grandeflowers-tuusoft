"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ShoppingBag, User, Star } from "lucide-react";
import Container from "./Container";
import Logo from "./Logo";
import { useContentStore } from "@/store/useContentStore";
import { useCartStore } from "@/store/useCartStore";
import { useStatsStore } from "@/store/useStatsStore";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Anasayfa" },
  { href: "/urunler/", label: "Ürünler" },
  { href: "/hakkimizda/", label: "Hakkımızda" },
  { href: "/ozel-gunler/", label: "Özel Günler" },
  { href: "/iletisim/", label: "İletişim" },
];

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const business = useContentStore((s) => s.content.business);
  const trackCall = useStatsStore((s) => s.trackCall);
  const items = useCartStore((s) => s.items);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);
  useEffect(() => setDrawerOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const cartCount = mounted ? items.reduce((sum, i) => sum + i.qty, 0) : 0;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur shadow-sm">
      <div className="hidden border-b border-navy/10 bg-navy md:flex">
        <Container className="flex h-9 items-center justify-between text-xs text-white/85">
          <span>{business.district}</span>
          <div className="flex items-center gap-5">
            <a href={business.phoneHref} onClick={() => trackCall()} className="hover:text-white">
              {business.phone}
            </a>
            <span className="flex items-center gap-1">
              <Star size={13} className="fill-red text-red" />
              {business.rating} ({business.reviewCount} değerlendirme)
            </span>
          </div>
        </Container>
      </div>

      <Container className="flex h-16 items-center justify-between md:h-20">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-heading text-sm font-semibold text-navy/80 transition hover:text-red",
                pathname === link.href && "text-red"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <Link
            href="/profil/"
            aria-label="Hesabım"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-navy transition hover:bg-navy/5 sm:flex"
          >
            <User size={20} />
          </Link>
          <Link
            href="/sepet/"
            aria-label="Sepetim"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-navy transition hover:bg-navy/5"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-red text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <a
            href={business.phoneHref}
            onClick={() => trackCall()}
            className="hidden items-center gap-2 rounded-full bg-red px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-red/30 transition hover:bg-red-dark lg:flex"
          >
            <Phone size={16} />
            Hemen Ara
          </a>
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Menüyü Aç"
            className="flex h-10 w-10 items-center justify-center rounded-full text-navy transition hover:bg-navy/5 md:hidden"
          >
            <Menu size={24} />
          </button>
        </div>
      </Container>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-navy/40 transition-opacity duration-300 md:hidden",
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 h-full w-[82%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-out md:hidden",
          drawerOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4">
          <Logo />
          <button
            onClick={() => setDrawerOpen(false)}
            aria-label="Menüyü Kapat"
            className="flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-navy/5"
          >
            <X size={22} />
          </button>
        </div>
        <nav className="flex flex-col gap-1 px-3 py-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-xl px-4 py-3.5 font-heading text-base font-semibold text-navy transition hover:bg-cream",
                pathname === link.href && "bg-cream text-red"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/profil/"
            className="rounded-xl px-4 py-3.5 font-heading text-base font-semibold text-navy transition hover:bg-cream"
          >
            Hesabım
          </Link>
        </nav>
        <div className="mt-auto space-y-3 border-t border-navy/10 px-5 py-5">
          <a
            href={business.phoneHref}
            onClick={() => trackCall()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy py-3.5 text-sm font-bold text-white"
          >
            <Phone size={17} />
            {business.phone}
          </a>
        </div>
      </aside>
    </header>
  );
}
