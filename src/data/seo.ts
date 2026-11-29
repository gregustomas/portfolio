import { contact, faq, projects, services, social } from "./site";

export const SITE = "https://tomasgregus.cz";
export const BRAND = "Tomáš Greguš";

const ID = {
  person: `${SITE}/#person`,
  business: `${SITE}/#business`,
  website: `${SITE}/#website`,
};

export const abs = (path: string) => new URL(path, SITE).href;

/** who stands behind the site — on every page */
export const baseGraph = () => [
  {
    "@type": "Person",
    "@id": ID.person,
    name: BRAND,
    url: SITE,
    jobTitle: "Webový vývojář",
    email: `mailto:${contact.email}`,
    telephone: contact.phone,
    sameAs: social.map((s) => s.href),
    knowsAbout: ["Tvorba webových stránek", "E-shopy na míru", "SEO", "Rezervační systémy", "WordPress", "Next.js", "Astro"],
  },
  {
    "@type": "ProfessionalService",
    "@id": ID.business,
    name: `${BRAND}: tvorba webů, e-shopů a systémů na míru`,
    url: SITE,
    image: abs("/og.png"),
    logo: abs("/favicon.svg"),
    description:
      "Tvorba webových stránek, e-shopů a systémů na míru včetně SEO, textů, hostingu a profilu firmy na Googlu.",
    founder: { "@id": ID.person },
    email: contact.email,
    telephone: contact.phone,
    areaServed: { "@type": "Country", name: "Česko" },
    availableLanguage: "cs",
    sameAs: social.map((s) => s.href),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Služby",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": abs(`/sluzby#${s.id}`),
          name: s.title,
          description: s.lead,
        },
      })),
    },
  },
  {
    "@type": "WebSite",
    "@id": ID.website,
    url: SITE,
    name: BRAND,
    inLanguage: "cs-CZ",
    publisher: { "@id": ID.business },
  },
];

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Úvod", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export const faqPage = () => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const servicesSchema = () =>
  services.map((s) => ({
    "@type": "Service",
    "@id": abs(`/sluzby#${s.id}`),
    name: s.title,
    serviceType: s.title,
    description: `${s.short} ${s.lead}`,
    provider: { "@id": ID.business },
    areaServed: { "@type": "Country", name: "Česko" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.title,
      itemListElement: s.points.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p } })),
    },
  }));

export const projectList = () => ({
  "@type": "ItemList",
  name: "Reference",
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: abs(`/reference/${p.slug}`),
    name: p.name,
  })),
});

export const caseStudy = (slug: string, image: string) => {
  const p = projects.find((x) => x.slug === slug)!;
  return {
    "@type": "CreativeWork",
    "@id": abs(`/reference/${p.slug}#case`),
    name: p.seoTitle,
    headline: p.seoTitle,
    description: p.summary,
    abstract: p.about,
    image,
    inLanguage: "cs-CZ",
    author: { "@id": ID.person },
    publisher: { "@id": ID.business },
    keywords: p.services.join(", "),
    about: { "@type": "WebSite", name: p.name, url: p.url },
  };
};
