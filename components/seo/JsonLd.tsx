export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Clínica Premium Recoleta",
    url: "https://clinicapremium.com.ar",
    logo: "https://clinicapremium.com.ar/logo.png",
    description:
      "Clínica médica de excelencia en Recoleta, Buenos Aires. Especialistas de primer nivel, tecnología de vanguardia y atención personalizada.",
    telephone: "+5411-4800-1234",
    email: "turnos@clinicapremium.com.ar",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Alvear 1234",
      addressLocality: "Recoleta",
      addressRegion: "Ciudad Autónoma de Buenos Aires",
      postalCode: "C1014",
      addressCountry: "AR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -34.5875,
      longitude: -58.3944,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "14:00",
      },
    ],
    medicalSpecialty: [
      "Cardiology",
      "Neurology",
      "Oncology",
      "Gastroenterology",
      "Orthopedics",
      "Dermatology",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "2400",
      bestRating: "5",
    },
    priceRange: "$$$$",
    currenciesAccepted: "ARS",
    paymentAccepted: "OSDE, Galeno, Swiss Medical, Medicus, Particular",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
