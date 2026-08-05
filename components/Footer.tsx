import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Container from "./Container";
import Logo from "./Logo";
import defaultContent from "@/data/content.json";

const business = defaultContent.business;

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <Container className="grid grid-cols-1 gap-10 py-14 md:grid-cols-4">
        <div className="space-y-4 md:col-span-1">
          <Logo dark />
          <p className="text-sm leading-relaxed text-white/60">
            Fatih Koca Mustafapaşa&apos;da özenle hazırlanan taze buketler, düğün ve tören
            çiçekleri.
          </p>
          <a
            href={business.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-red"
            aria-label="Instagram"
          >
            <InstagramIcon className="h-[18px] w-[18px]" />
          </a>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-white">
            Sayfalar
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/" className="transition hover:text-red">Anasayfa</Link></li>
            <li><Link href="/urunler/" className="transition hover:text-red">Ürünler</Link></li>
            <li><Link href="/hakkimizda/" className="transition hover:text-red">Hakkımızda</Link></li>
            <li><Link href="/ozel-gunler/" className="transition hover:text-red">Özel Günler</Link></li>
            <li><Link href="/iletisim/" className="transition hover:text-red">İletişim</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-white">
            Hesap
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/giris/" className="transition hover:text-red">Giriş Yap</Link></li>
            <li><Link href="/kayit/" className="transition hover:text-red">Kayıt Ol</Link></li>
            <li><Link href="/sepet/" className="transition hover:text-red">Sepetim</Link></li>
            <li><Link href="/profil/" className="transition hover:text-red">Siparişlerim</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-white">
            İletişim
          </h3>
          <a href={business.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 transition hover:text-red">
            <MapPin size={16} className="mt-0.5 shrink-0" />
            {business.address}
          </a>
          <a href={business.phoneHref} className="flex items-center gap-2.5 transition hover:text-red">
            <Phone size={16} className="shrink-0" />
            {business.phone}
          </a>
          <a href={`mailto:${business.email}`} className="flex items-center gap-2.5 transition hover:text-red">
            <Mail size={16} className="shrink-0" />
            {business.email}
          </a>
          <p className="flex items-center gap-2.5">
            <Clock size={16} className="shrink-0" />
            7/24 Açık
          </p>
        </div>
      </Container>

      <div className="border-t border-white/10 py-5">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {business.legalName}. Tüm hakları saklıdır.</p>
          <p>Fatih, İstanbul</p>
        </Container>
      </div>
    </footer>
  );
}
