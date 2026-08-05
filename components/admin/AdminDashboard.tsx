"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Phone,
  Sparkles,
  Package,
  Star,
  LogOut,
  Menu,
  X,
  Eye,
  Save,
} from "lucide-react";
import Logo from "../Logo";
import Toast from "./Toast";
import OverviewTab from "./tabs/OverviewTab";
import ContactTab from "./tabs/ContactTab";
import HeroTab from "./tabs/HeroTab";
import ProductsTab from "./tabs/ProductsTab";
import ReviewsTab from "./tabs/ReviewsTab";
import { useContentStore } from "@/store/useContentStore";
import { useAdminAuthStore } from "@/store/useAdminAuthStore";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/lib/types";

const NAV_ITEMS = [
  { id: "overview", label: "Genel Bakış", icon: LayoutDashboard },
  { id: "contact", label: "İletişim & Sosyal Medya", icon: Phone },
  { id: "hero", label: "Hero & Slogan", icon: Sparkles },
  { id: "products", label: "Ürünler", icon: Package },
  { id: "reviews", label: "Müşteri Yorumları", icon: Star },
];

export default function AdminDashboard() {
  const storedContent = useContentStore((s) => s.content);
  const setBusiness = useContentStore((s) => s.setBusiness);
  const setHero = useContentStore((s) => s.setHero);
  const setProducts = useContentStore((s) => s.setProducts);
  const setReviews = useContentStore((s) => s.setReviews);
  const logout = useAdminAuthStore((s) => s.logout);

  const [activeTab, setActiveTab] = useState("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [draft, setDraft] = useState<SiteContent>(storedContent);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    setDraft(storedContent);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = () => {
    setBusiness(draft.business);
    setHero(draft.hero);
    setProducts(draft.products);
    setReviews(draft.reviews);
    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 2500);
  };

  const activeLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label ?? "";

  return (
    <div className="min-h-screen bg-cream lg:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-navy/10 bg-white lg:flex lg:flex-col">
        <div className="border-b border-navy/10 px-6 py-5">
          <Logo />
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition",
                  activeTab === item.id ? "bg-navy text-white" : "text-navy/65 hover:bg-navy/5"
                )}
              >
                <Icon size={17} />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="border-t border-navy/10 p-4">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-navy/60 transition hover:bg-navy/5"
          >
            <LogOut size={17} />
            Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-navy/40 transition-opacity duration-300 lg:hidden",
          mobileNavOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setMobileNavOpen(false)}
      />
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden",
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4">
          <Logo />
          <button
            onClick={() => setMobileNavOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-navy/5"
          >
            <X size={22} />
          </button>
        </div>
        <nav className="space-y-1 p-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileNavOpen(false);
                }}
                className={cn(
                  "flex min-h-[44px] w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition",
                  activeTab === item.id ? "bg-navy text-white" : "text-navy/65 hover:bg-navy/5"
                )}
              >
                <Icon size={17} />
                {item.label}
              </button>
            );
          })}
          <button
            onClick={logout}
            className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-navy/60 transition hover:bg-navy/5"
          >
            <LogOut size={17} />
            Çıkış Yap
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-navy/10 bg-white/95 px-5 py-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-navy/5 lg:hidden"
            >
              <Menu size={22} />
            </button>
            <h1 className="font-heading text-lg font-bold text-navy sm:text-xl">{activeLabel}</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-2 rounded-full border border-navy/15 px-4 py-2.5 text-xs font-bold text-navy transition hover:bg-navy/5 sm:flex"
            >
              <Eye size={15} />
              Siteyi Önizle
            </Link>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-full bg-red px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-red/25 transition hover:bg-red-dark sm:px-5"
            >
              <Save size={15} />
              Değişiklikleri Kaydet
            </button>
          </div>
        </header>

        <main className="p-5 sm:p-8">
          {activeTab === "overview" && <OverviewTab />}
          {activeTab === "contact" && (
            <ContactTab
              business={draft.business}
              onChange={(business) => setDraft({ ...draft, business })}
            />
          )}
          {activeTab === "hero" && (
            <HeroTab hero={draft.hero} onChange={(hero) => setDraft({ ...draft, hero })} />
          )}
          {activeTab === "products" && (
            <ProductsTab
              products={draft.products}
              categories={draft.categories}
              onChange={(products) => setDraft({ ...draft, products })}
            />
          )}
          {activeTab === "reviews" && (
            <ReviewsTab
              reviews={draft.reviews}
              onChange={(reviews) => setDraft({ ...draft, reviews })}
            />
          )}
        </main>
      </div>

      <Toast message="Değişiklikler başarıyla kaydedildi" show={showToast} />
    </div>
  );
}
