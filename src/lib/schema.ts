import { site, absoluteUrl } from "./site";
import { services, type Service, type Faq } from "./services";
import { largest } from "./photos";

const businessId = absoluteUrl("/#business");

const sameAs = () => Object.values(site.social).filter(Boolean);

const postalAddress = () => ({
  "@type": "PostalAddress",
  streetAddress: site.address.line1,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.countryCode,
});

const offer = (name: string, price: number, url: string) => ({
  "@type": "Offer",
  name,
  url,
  priceCurrency: "INR",
  priceSpecification: { "@type": "PriceSpecification", minPrice: price, priceCurrency: "INR" },
});

/** The studio as a local business: the main entity for Google's local results. */
export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": businessId,
  name: site.name,
  url: absoluteUrl("/"),
  description: site.description,
  image: absoluteUrl(largest("f76262234")),
  logo: absoluteUrl("/icon.svg"),
  priceRange: site.priceRange,
  currenciesAccepted: "INR",
  address: postalAddress(),
  hasMap: site.address.mapsUrl,
  ...(site.phone ? { telephone: `+${site.phone}` } : {}),
  ...(site.email ? { email: site.email } : {}),
  ...(sameAs().length ? { sameAs: sameAs() } : {}),
  areaServed: site.areasServed.map((name) => ({ "@type": "City", name })),
  knowsAbout: ["Wedding photography", "Wedding videography", "Pre-wedding shoots", "Instagram reels", "Ad films", "Product photography", "Drone photography", "Social media management"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Photography and video services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(`/services/${s.slug}`) },
      priceCurrency: "INR",
      priceSpecification: { "@type": "PriceSpecification", minPrice: s.from, priceCurrency: "INR" },
    })),
  },
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  url: absoluteUrl("/"),
  name: site.name,
  inLanguage: "en-IN",
  publisher: { "@id": businessId },
});

export const serviceSchema = (s: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  serviceType: s.name,
  description: s.metaDescription,
  url: absoluteUrl(`/services/${s.slug}`),
  image: absoluteUrl(largest(s.hero)),
  provider: { "@id": businessId },
  areaServed: site.areasServed.map((name) => ({ "@type": "City", name })),
  offers: s.packages.map((p) => offer(p.name, p.price, absoluteUrl(`/services/${s.slug}`))),
});

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
});
