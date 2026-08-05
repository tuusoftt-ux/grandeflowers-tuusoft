"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Flower2, Building2, PartyPopper, Phone, ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import { useContentStore } from "@/store/useContentStore";
import { useStatsStore } from "@/store/useStatsStore";
import { buildWhatsappUrl } from "@/lib/utils";

const ICONS = [Heart, Flower2, Building2, PartyPopper];

export default function OzelGunlerPage() {
  const { delivery, business } = useContentStore((s) => s.content);
  const trackCall = useStatsStore((s) => s.trackCall);
  const whatsappUrl = buildWhatsappUrl(business.whatsapp, business.whatsappMessage);

  return (
    <>
      <section className="overflow-hidden bg-gradient-to-b from-white to-cream py-14 md:py-20">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-red">
              {delivery.subtitle}
            </p>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              {delivery.title}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-navy/70">{delivery.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-green px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-green/25 transition hover:bg-green-dark"
              >
                WhatsApp&apos;tan Bilgi Al
              </a>
              <a
                href={business.phoneHref}
                onClick={() => trackCall()}
                className="inline-flex items-center gap-2 rounded-full border-2 border-navy px-7 py-3.5 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
              >
                <Phone size={16} />
                {business.phone}
              </a>
            </div>
          </div>
          <div className="shimmer-border relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-navy/20">
            <Image
              src="/images/google/photo-4.jpg"
              alt="GRANDE FLOWERS özel gün buketi teslimatı"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 md:py-20">
        <Container>
          <h2 className="font-heading text-3xl font-extrabold text-navy">Hizmet Alanlarımız</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {delivery.items.map((item, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <div key={item.title} className="flex gap-4 rounded-2xl border border-navy/10 p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red/10 text-red">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-navy">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy/65">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-navy/10 py-14 text-center md:py-16">
        <Container>
          <h2 className="font-heading text-2xl font-extrabold text-navy">
            Özel gününüz için hemen bize ulaşın
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-navy/60">
            Teslimat uygunluğu ve fiyat bilgisi için telefon veya WhatsApp&apos;tan yazmanız
            yeterli.
          </p>
          <Link
            href="/urunler/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark"
          >
            Ürünleri İncele
            <ArrowRight size={16} />
          </Link>
        </Container>
      </section>
    </>
  );
}
