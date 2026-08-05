"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, Clock, ArrowRight, Sparkles } from "lucide-react";
import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import ReviewsMarquee from "@/components/ReviewsMarquee";
import GalleryLightbox from "@/components/GalleryLightbox";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import { useContentStore } from "@/store/useContentStore";
import { useStatsStore } from "@/store/useStatsStore";

const USP_ICONS = [Sparkles, Clock, MapPin];

export default function HomePage() {
  const content = useContentStore((s) => s.content);
  const trackCall = useStatsStore((s) => s.trackCall);
  const { hero, usps, about, products, reviews, gallery, faq, business } = content;
  const featured = products.slice(0, 8);

  return (
    <>
      {/* HERO */}
      <section className="overflow-hidden bg-gradient-to-b from-white to-cream py-14 md:py-20 lg:py-24">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-red">
              {hero.eyebrow}
            </p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.08] text-navy sm:text-5xl lg:text-[3.4rem]">
              {hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-navy/70">
              {hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={hero.ctaPrimaryHref}
                className="inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red/25 transition hover:bg-red-dark"
              >
                {hero.ctaPrimary}
                <ArrowRight size={17} />
              </Link>
              <a
                href={hero.ctaSecondaryHref}
                onClick={() => trackCall()}
                className="inline-flex items-center gap-2 rounded-full border-2 border-navy px-7 py-3.5 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
              >
                <Phone size={16} />
                {hero.ctaSecondary}
              </a>
            </div>
            <div className="mt-10 flex items-center gap-8 border-t border-navy/10 pt-6">
              <div>
                <p className="font-heading text-3xl font-extrabold text-navy">{business.rating}</p>
                <p className="text-xs text-navy/50">Google Puanı</p>
              </div>
              <div className="h-9 w-px bg-navy/10" />
              <div>
                <p className="font-heading text-3xl font-extrabold text-navy">{business.reviewCount}+</p>
                <p className="text-xs text-navy/50">Değerlendirme</p>
              </div>
              <div className="h-9 w-px bg-navy/10" />
              <div>
                <p className="font-heading text-3xl font-extrabold text-navy">7/24</p>
                <p className="text-xs text-navy/50">Hizmet</p>
              </div>
            </div>
          </div>

          <div className="shimmer-border relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-2xl shadow-navy/20 lg:aspect-[5/6]">
            <Image
              src={hero.image}
              alt="GRANDE FLOWERS elde tutulan kırmızı gül buketi"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {/* USPs */}
      <section className="border-y border-navy/10 bg-white py-14">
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

      {/* FEATURED PRODUCTS */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-3xl font-extrabold text-navy">Öne Çıkan Ürünler</h2>
              <p className="mt-2 text-sm text-navy/60">
                Vitrinimizden seçtiğimiz taze buketler ve aranjmanlar
              </p>
            </div>
            <Link
              href="/urunler/"
              className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-red transition hover:text-red-dark"
            >
              Tüm Ürünleri Gör
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Container>
      </section>

      {/* ABOUT */}
      <section className="bg-white py-16 md:py-20">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="shimmer-border relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src={about.image}
              alt="GRANDE FLOWERS mağaza içi çiçek reyonu"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-heading text-3xl font-extrabold text-navy">{about.title}</h2>
            <div className="mt-5 space-y-4">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-navy/70">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* GALLERY */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-extrabold text-navy">Fotoğraf Galerisi</h2>
            <p className="mt-2 text-sm text-navy/60">
              Mağazamızdan ve hazırladığımız buketlerden kareler. Büyütmek için bir fotoğrafa tıklayın.
            </p>
          </div>
          <div className="mt-10">
            <GalleryLightbox images={gallery} />
          </div>
        </Container>
      </section>

      {/* REVIEWS */}
      <section className="border-y border-navy/10 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h2 className="font-heading text-3xl font-extrabold text-navy">Müşterilerimiz Ne Diyor?</h2>
          <p className="mt-2 text-sm text-navy/60">
            Google üzerinde {business.rating} puan ve {business.reviewCount}+ değerlendirme
          </p>
        </div>
        <div className="mt-10">
          <ReviewsMarquee reviews={reviews} />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <Container className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-extrabold text-navy">
              Müşterilerimizin Merak Ettikleri
            </h2>
            <p className="mt-2 text-sm text-navy/60">Sıkça sorulan sorular</p>
          </div>
          <div className="mt-10">
            <FaqAccordion items={faq} />
          </div>
        </Container>
      </section>

      {/* CONTACT */}
      <section className="bg-white py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="font-heading text-3xl font-extrabold text-navy">Bize Ulaşın</h2>
                <p className="mt-2 text-sm text-navy/60">
                  Fatih Koca Mustafapaşa&apos;daki mağazamızdan sorularınızı yanıtlıyoruz.
                </p>
              </div>
              <div className="space-y-4 rounded-2xl border border-navy/10 p-5">
                <div className="flex items-start gap-3">
                  <MapPin size={19} className="mt-0.5 shrink-0 text-red" />
                  <p className="text-sm text-navy/75">{business.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={19} className="shrink-0 text-red" />
                  <a href={business.phoneHref} onClick={() => trackCall()} className="text-sm text-navy/75 hover:text-red">
                    {business.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={19} className="shrink-0 text-red" />
                  <p className="text-sm text-navy/75">Haftanın her günü 24 saat açık</p>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-navy/10">
                <iframe
                  src={business.mapEmbedUrl}
                  width="100%"
                  height="260"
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
      </section>
    </>
  );
}
