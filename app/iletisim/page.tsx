"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import { useContentStore } from "@/store/useContentStore";
import { useStatsStore } from "@/store/useStatsStore";

export default function IletisimPage() {
  const business = useContentStore((s) => s.content.business);
  const trackCall = useStatsStore((s) => s.trackCall);

  return (
    <Container className="py-10 md:py-14">
      <div className="mb-10 max-w-2xl">
        <h1 className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">İletişim</h1>
        <p className="mt-2 text-sm text-navy/60">
          Fatih Koca Mustafapaşa&apos;daki mağazamızdan sorularınızı yanıtlıyor, siparişlerinizi
          alıyoruz.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-navy/10 p-5">
              <MapPin size={20} className="text-red" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-navy/45">Adres</p>
              <p className="mt-1 text-sm text-navy/75">{business.address}</p>
            </div>
            <div className="rounded-2xl border border-navy/10 p-5">
              <Phone size={20} className="text-red" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-navy/45">Telefon</p>
              <a
                href={business.phoneHref}
                onClick={() => trackCall()}
                className="mt-1 block text-sm text-navy/75 hover:text-red"
              >
                {business.phone}
              </a>
            </div>
            <div className="rounded-2xl border border-navy/10 p-5">
              <Mail size={20} className="text-red" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-navy/45">E-posta</p>
              <a href={`mailto:${business.email}`} className="mt-1 block text-sm text-navy/75 hover:text-red">
                {business.email}
              </a>
            </div>
            <div className="rounded-2xl border border-navy/10 p-5">
              <Clock size={20} className="text-red" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-navy/45">
                Çalışma Saatleri
              </p>
              <p className="mt-1 text-sm text-navy/75">Haftanın her günü 24 saat açık</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-navy/10">
            <iframe
              src={business.mapEmbedUrl}
              width="100%"
              height="320"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="GRANDE FLOWERS Konum Haritası"
            />
          </div>
        </div>

        <ContactForm />
      </div>
    </Container>
  );
}
