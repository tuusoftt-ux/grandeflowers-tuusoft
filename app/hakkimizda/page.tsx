"use client";

import Image from "next/image";
import { Sparkles, Clock, MapPin } from "lucide-react";
import Container from "@/components/Container";
import GalleryLightbox from "@/components/GalleryLightbox";
import { useContentStore } from "@/store/useContentStore";

const USP_ICONS = [Sparkles, Clock, MapPin];

export default function HakkimizdaPage() {
  const { about, usps, gallery, business } = useContentStore((s) => s.content);

  return (
    <>
      <section className="bg-white py-14 md:py-20">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-red">
              Hakkımızda
            </p>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              {about.title}
            </h1>
            <div className="mt-5 space-y-4">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-navy/70">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="shimmer-border relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src={about.image}
              alt="GRANDE FLOWERS mağaza içi"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="border-y border-navy/10 py-14 md:py-20">
        <Container className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {usps.map((usp, i) => {
            const Icon = USP_ICONS[i % USP_ICONS.length];
            return (
              <div key={usp.title} className="flex flex-col items-start gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green/15 text-green-dark">
                  <Icon size={22} />
                </span>
                <h3 className="font-heading text-lg font-bold text-navy">{usp.title}</h3>
                <p className="text-sm leading-relaxed text-navy/65">{usp.description}</p>
              </div>
            );
          })}
        </Container>
      </section>

      <section className="bg-white py-14 md:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-extrabold text-navy">Vitrinimizden</h2>
            <p className="mt-2 text-sm text-navy/60">
              {business.district} mağazamızdan ve hazırladığımız buketlerden kareler
            </p>
          </div>
          <div className="mt-10">
            <GalleryLightbox images={gallery} />
          </div>
        </Container>
      </section>
    </>
  );
}
