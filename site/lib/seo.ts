import type { Post, Project } from "@/lib/content";
import { categoryLabel, site } from "@/lib/site";

const abs = (p: string) => new URL(p, site.url).toString();

export function businessLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": abs("/#firma"),
    name: site.name,
    url: site.url,
    logo: abs("/brand/arhon-symbol.svg"),
    image: abs("/img/casa-parter-ranca/1-casa-mica-traditionala-parter-acoperis-terasa-acoperita-1.jpg"),
    description: "Birou de arhitectură: proiectare integrată (arhitectură, structură, instalații), consultanță și execuție prin parteneri.",
    foundingDate: String(site.founded),
    telephone: site.phoneIntl,
    email: site.email,
    priceRange: "de la 15 €/m²",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.district,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: site.hours.days, opens: site.hours.opens, closes: site.hours.closes }],
    areaServed: ["România", "Germania", "Islanda"],
    knowsAbout: ["proiectare case", "proiectare blocuri", "proiectare hale", "structură metalică ușoară", "autorizație de construire", "DTAC", "PTh", "DDE"],
    sameAs: site.social.map((s) => s.href).filter(Boolean),
  };
}

export function websiteLd() {
  return { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, inLanguage: "ro-RO", publisher: { "@id": abs("/#firma") } };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Acasă", path: "/" }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function projectLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    url: abs(`/proiecte/${p.slug}`),
    genre: categoryLabel(p.category),
    creator: { "@id": abs("/#firma") },
    image: [p.cover, ...p.renders.slice(0, 4)].filter(Boolean).map((i) => abs(i!.src)),
    description: p.subtitle ?? undefined,
    contentLocation: { "@type": "Place", name: p.location, address: { "@type": "PostalAddress", addressLocality: p.location, addressCountry: p.country } },
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
  };
}

export function postLd(p: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date ?? undefined,
    dateModified: p.modified ?? p.date ?? undefined,
    inLanguage: "ro-RO",
    author: { "@id": abs("/#firma") },
    publisher: { "@id": abs("/#firma") },
    mainEntityOfPage: abs(`/jurnal/${p.slug}`),
  };
}
