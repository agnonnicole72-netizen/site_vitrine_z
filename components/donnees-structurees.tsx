import { questions } from "@/components/questions"
import { formations, services, site, urlSite } from "@/lib/site"

/* The phone number is left out on purpose until the real one is known */
const donnees = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FinancialService",
      "@id": `${urlSite}/#organisation`,
      name: site.nom,
      url: urlSite,
      logo: `${urlSite}/images/logo-zibo.png`,
      image: `${urlSite}/opengraph-image.png`,
      email: site.email,
      address: { "@type": "PostalAddress", addressLocality: "Abomey-Calavi", addressCountry: "BJ" },
      areaServed: { "@type": "Country", name: "Bénin" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services et formations",
        itemListElement: [...services, ...formations].map(({ titre, texte }) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: titre, description: texte },
        })),
      },
    },
    {
      "@type": "WebSite",
      name: site.nom,
      url: urlSite,
      inLanguage: "fr",
      publisher: { "@id": `${urlSite}/#organisation` },
    },
    {
      "@type": "FAQPage",
      mainEntity: questions.map(({ q, r }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: r },
      })),
    },
  ],
}

export default function DonneesStructurees() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees).replace(/</g, "\\u003c") }}
    />
  )
}
