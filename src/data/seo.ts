import { contact, faq, projects, services, social } from "./site";
import { places, type Place } from "./places";

export const SITE = "https://tomasgregus.cz";
export const BRAND = "Tomáš Greguš";

const ID = {
  person: `${SITE}/#person`,
  business: `${SITE}/#business`,
  website: `${SITE}/#website`,
};

export const abs = (path: string) => new URL(path, SITE).href;

const kraj = (name: string, wiki: string) => ({ "@type": "AdministrativeArea", name, sameAs: wiki });
const KRAJE = {
  "Zlínský kraj": kraj("Zlínský kraj", "https://cs.wikipedia.org/wiki/Zl%C3%ADnsk%C3%BD_kraj"),
  "Olomoucký kraj": kraj("Olomoucký kraj", "https://cs.wikipedia.org/wiki/Olomouck%C3%BD_kraj"),
};

export const cityNode = (p: Place) => ({
  "@type": "City",
  name: p.name,
  sameAs: p.wiki,
  containedInPlace: KRAJE[p.region],
});

/** home region first, then the towns with their own page, then the rest of the country */
const areaServed = () => [KRAJE["Zlínský kraj"], ...places.map(cityNode), { "@type": "Country", name: "Česko" }];

/** registered seat; the same address as on Firmy.cz and in the footer */
const address = {
  "@type": "PostalAddress",
  streetAddress: contact.seat.street,
  addressLocality: contact.seat.town,
  postalCode: contact.seat.zip,
  addressRegion: "Zlínský kraj",
  addressCountry: "CZ",
};

/** who stands behind the site — on every page */
export const baseGraph = () => [
  {
    "@type": "Person",
    "@id": ID.person,
    name: BRAND,
    url: SITE,
    jobTitle: "Webový vývojář",
    address,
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
      "Tvorba webových stránek, e-shopů a systémů na míru včetně SEO, textů, hostingu a profilu firmy na Googlu. Sídlo v Bystřici pod Hostýnem, klienti ze Zlínského kraje, okolí i z celé ČR.",
    founder: { "@id": ID.person },
    email: contact.email,
    telephone: contact.phone,
    identifier: { "@type": "PropertyValue", propertyID: "IČO", value: contact.ico },
    address,
    areaServed: areaServed(),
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

export const faqPage = (items: { q: string; a: string }[] = faq) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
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
    areaServed: areaServed(),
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

/** /tvorba-webu/<town>: the service as offered in that town */
export const placeService = (p: Place) => ({
  "@type": "Service",
  "@id": abs(`/tvorba-webu/${p.slug}#sluzba`),
  name: p.title,
  serviceType: "Tvorba webových stránek",
  description: p.description,
  url: abs(`/tvorba-webu/${p.slug}`),
  provider: { "@id": ID.business },
  areaServed: cityNode(p),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `Služby ${p.loc}`,
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@id": abs(`/sluzby#${s.id}`) } })),
  },
});

export const placeList = () => ({
  "@type": "ItemList",
  name: "Tvorba webů podle měst",
  itemListElement: places.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: abs(`/tvorba-webu/${p.slug}`),
    name: p.title,
  })),
});
