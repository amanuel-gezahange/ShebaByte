import { contact, services, site } from "@/lib/data";
import { locations } from "@/lib/locations";

/** Structured data (schema.org) that tells search engines who ShebaByte is, where it works and what it offers. */

export const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const areaServed = [
  ...locations.map((l) => ({ "@type": "City", name: l.name })),
  { "@type": "Country", name: "Ethiopia" },
];

const sameAs = [contact.linkedin, ...contact.profiles].filter(Boolean);

/** Site-wide: the company as a local business, plus the website itself. */
export const siteLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: site.name,
      alternateName: ["Sheba Byte", "ShebaByte Software Company"],
      slogan: "Software development company in Ethiopia",
      disambiguatingDescription: "ShebaByte is a software development company in Addis Ababa, Ethiopia that builds websites, mobile apps and business systems.",
      url: site.url,
      logo: `${site.url}/icon.svg`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: contact.email,
      telephone: contact.phones[0].replace(/\s/g, ""),
      address: { "@type": "PostalAddress", streetAddress: "Saris, Adey Ababa", addressLocality: "Addis Ababa", addressCountry: "ET" },
      areaServed,
      knowsAbout: ["Software development", "Website development", "Web design", "Mobile app development", "Business management systems", "ERP systems", "Enterprise resource planning", "Artificial intelligence", "AI chatbots", "Business process automation", "Inventory management software", "Point of sale systems", "School management systems"],
      contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: contact.phones[0].replace(/\s/g, ""), email: contact.email, areaServed: "ET", availableLanguage: ["English", "Amharic"] },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` } })),
      },
      ...(sameAs.length ? { sameAs } : {}),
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

/** A city page: the same services, offered to businesses in one city. */
export const locationLd = (l: { name: string; title: string; description: string; slug: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: l.title,
  serviceType: "Software, ERP, AI and website development",
  description: l.description,
  url: `${site.url}/locations/${l.slug}`,
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "City", name: l.name },
});

export const articleLd = (g: { title: string; description: string; slug: string; date: string; lang?: string }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: g.title,
  description: g.description,
  datePublished: g.date,
  dateModified: g.date,
  inLanguage: g.lang ?? "en",
  image: `${site.url}/guides/${g.slug}/opengraph-image`,
  mainEntityOfPage: `${site.url}/guides/${g.slug}`,
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
});
