import brand from "@/content/brand.json";
import address from "@/content/address.json";

/**
 * JSON-LD Schema.org Restaurant — améliore le référencement (rich results Google :
 * note en étoiles, horaires, prix, carte).
 */
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: brand.name,
    image: [`${brand.social.website}/images/gallery-official-04.png`],
    "@id": brand.social.website,
    url: brand.social.website,
    telephone: brand.contact.phoneIntl,
    priceRange: "€€",
    servesCuisine: ["Indienne", "Pakistanaise"],
    acceptsReservations: true,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1 rue Bellièvre",
      addressLocality: "Lyon",
      postalCode: "69005",
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: address.lat,
      longitude: address.lng,
    },
    sameAs: [brand.social.instagram, brand.social.facebook],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: brand.rating,
      reviewCount: brand.reviewCount,
      bestRating: 5,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "12:00",
        closes: "15:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "19:00",
        closes: "23:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
