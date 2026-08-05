import defaultContent from "@/data/content.json";

export default function JsonLd() {
  const b = defaultContent.business;

  const openingHoursSpecification = b.openingHours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.day,
    opens: "00:00",
    closes: "23:59",
  }));

  const data = {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: b.legalName,
    image: "https://grandeflowers.com.tr/images/google/photo-1.jpg",
    telephone: b.phone,
    email: b.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.address,
      addressLocality: "Fatih",
      addressRegion: "İstanbul",
      postalCode: "34100",
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: b.lat,
      longitude: b.lng,
    },
    url: "https://grandeflowers.com.tr",
    sameAs: [b.instagram],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: b.rating,
      reviewCount: b.reviewCount,
    },
    openingHoursSpecification,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
