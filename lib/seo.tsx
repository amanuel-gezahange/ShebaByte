import { contact, products, services, site } from "@/lib/data";

/** Structured data (schema.org) that tells search engines who ShebaByte is, where it works and what it offers. */

export const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const areaServed = [
  { "@type": "City", name: "Addis Ababa" },
  { "@type": "Country", name: "Ethiopia" },
];

/** Site-wide: the company as a local business, plus the website itself. */
export const siteLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: contact.email,
      telephone: contact.phones[0].replace(/\s/g, ""),
      address: { "@type": "PostalAddress", streetAddress: "Gelan, Sidama, Awash", addressCountry: "ET" },
      areaServed,
      knowsAbout: ["Software development", "Website development", "Web design", "Mobile app development", "Inventory management software", "Point of sale systems", "Pharmacy management software"],
      contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: contact.phones[0].replace(/\s/g, ""), email: contact.email, areaServed: "ET", availableLanguage: ["English", "Amharic"] },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services and products",
        itemListElement: [
          ...services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` } })),
          ...products.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "SoftwareApplication", name: p.name, url: `${site.url}/products/${p.slug}` } })),
        ],
      },
      ...(contact.linkedin ? { sameAs: [contact.linkedin] } : {}),
    },
    { "@type": "WebSite", "@id": WEBSITE_ID, url: site.url, name: site.name, description: site.description, inLanguage: "en", publisher: { "@id": ORG_ID } },
  ],
};

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Trail of [name, path] pairs, starting from the home page. */
export const breadcrumbLd = (trail: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${path}` })),
});

export const serviceLd = (s: { title: string; description: string; slug: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  serviceType: s.title,
  description: s.description,
  url: `${site.url}/services/${s.slug}`,
  provider: { "@id": ORG_ID },
  areaServed,
});

export const articleLd = (g: { title: string; description: string; slug: string; date: string }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: g.title,
  description: g.description,
  datePublished: g.date,
  dateModified: g.date,
  inLanguage: "en",
  image: `${site.url}/guides/${g.slug}/opengraph-image`,
  mainEntityOfPage: `${site.url}/guides/${g.slug}`,
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
});
