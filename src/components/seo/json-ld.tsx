import { storeInfo } from "@/lib/store-info";

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: storeInfo.name,
    description:
      "Épicerie marocaine halal à Montréal. Viandes halal certifiées, épices marocaines, fruits et légumes frais.",
    url: "https://marcheanfa.ca",
    telephone: "+1-514-555-0123",
    email: "info@marcheanfa.ca",
    address: {
      "@type": "PostalAddress",
      streetAddress: storeInfo.address.street,
      addressLocality: storeInfo.address.city,
      addressRegion: storeInfo.address.region,
      postalCode: storeInfo.address.postalCode,
      addressCountry: storeInfo.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: storeInfo.geo.latitude,
      longitude: storeInfo.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "10:00",
        closes: "20:00",
      },
    ],
    priceRange: "$$",
    servesCuisine: "Moroccan",
    keywords:
      "Marché marocain Montréal, Épicerie halal Montréal, Produits marocains Montréal, Viande halal Montréal",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
