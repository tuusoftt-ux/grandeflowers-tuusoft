import type { Metadata } from "next";
import { montserrat, openSans } from "@/lib/fonts";
import SiteChrome from "@/components/SiteChrome";
import JsonLd from "@/components/JsonLd";
import PageViewTracker from "@/components/PageViewTracker";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://grandeflowers.com.tr"),
  title: {
    default: "GRANDE FLOWERS | Fatih Çiçekçi - Buket, Gül, Orkide ve Çelenk",
    template: "%s | GRANDE FLOWERS",
  },
  description:
    "GRANDE FLOWERS, Fatih Koca Mustafapaşa'da taze gül, buket, orkide ve düğün/cenaze çiçeği hazırlayan butik çiçekçi. Aynı gün teslimat, WhatsApp'tan sipariş.",
  keywords: ["Fatih çiçekçi", "çiçek siparişi", "gül buketi", "orkide", "çelenk", "İstanbul çiçekçi"],
  openGraph: {
    title: "GRANDE FLOWERS | Fatih Çiçekçi",
    description:
      "Fatih Koca Mustafapaşa'da taze çiçek, buket, orkide ve özel gün çiçek teslimatı.",
    url: "https://grandeflowers.com.tr",
    siteName: "GRANDE FLOWERS",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${montserrat.variable} ${openSans.variable}`}>
      <body className="flex min-h-screen flex-col font-body antialiased">
        <JsonLd />
        <PageViewTracker />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
