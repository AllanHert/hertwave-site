import { PHONE_E164 } from "@/content/contact";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import type { Locale } from "@/i18n/config";

const SITE_URL = "https://hertwave.com";

const ORG_ID = `${SITE_URL}#organization`;
const WEBSITE_ID = `${SITE_URL}#website`;
const FOUNDER_ID = `${SITE_URL}#allan-hert`;

const SOCIAL_LINKS = [
  "https://github.com/hertwave",
  "https://linkedin.com/company/hertwave",
  "https://instagram.com/hertwave",
] as const;

// ============================================
// Organization - base de toda identidade da marca
// ============================================
export const organizationSchema = (locale: Locale) => ({
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Hertwave",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo.png`,
    width: 480,
    height: 120,
  },
  image: `${SITE_URL}/apple-touch-icon.png`,
  description:
    locale === "pt"
      ? "Agência de design e desenvolvimento web premium. Sites institucionais, landing pages e experiências digitais sob medida."
      : "Premium web design and development agency. Custom websites, landing pages and digital experiences.",
  email: locale === "pt" ? "contato@hertwave.com" : "contact@hertwave.com",
  telephone: `+${PHONE_E164}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  areaServed: { "@type": "Place", name: "Worldwide" },
  founder: { "@id": FOUNDER_ID },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${PHONE_E164}`,
      contactType: "customer support",
      email: locale === "pt" ? "contato@hertwave.com" : "contact@hertwave.com",
      availableLanguage: ["pt-BR", "en"],
    },
  ],
  sameAs: SOCIAL_LINKS,
});

// ============================================
// WebSite - identifica o site como entidade pesquisável
// ============================================
export const websiteSchema = (locale: Locale) => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: "Hertwave",
  description:
    locale === "pt"
      ? "Agência de sites premium. Design sob medida, tecnologia moderna, suporte contínuo."
      : "Premium web agency. Bespoke design, modern technology, ongoing support.",
  inLanguage: locale === "pt" ? "pt-BR" : "en",
  publisher: { "@id": ORG_ID },
});

// ============================================
// Person - Allan Hert (founder), reforça E-E-A-T
// ============================================
export const personSchema = (locale: Locale) => ({
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: "Allan Hert",
  url: `${SITE_URL}/${locale}/sobre`,
  jobTitle: locale === "pt" ? "Fundador & Designer" : "Founder & Designer",
  worksFor: { "@id": ORG_ID },
  sameAs: SOCIAL_LINKS,
});

// ============================================
// BreadcrumbList - navegação hierárquica
// ============================================
interface BreadcrumbItem {
  name: string;
  path: string;
}

export const breadcrumbSchema = (
  locale: Locale,
  items: BreadcrumbItem[],
) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    item: `${SITE_URL}/${locale}${item.path}`,
  })),
});

// ============================================
// Service - cada um dos 4 serviços oferecidos
// Inclui OfferCatalog com os 3 planos como Offer
// ============================================
export const servicesSchema = (dict: Dictionary, locale: Locale) => {
  const offers = dict.pricing.plans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    description: plan.description,
    price: extractPrice(plan.price),
    priceCurrency: locale === "pt" ? "BRL" : "USD",
    availability: "https://schema.org/InStock",
    url: `${SITE_URL}/${locale}/contato`,
  }));

  return dict.servicesPage.details.map((service) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/${locale}/servicos#${service.id}`,
    name: service.title,
    description: service.description,
    provider: { "@id": ORG_ID },
    serviceType: service.title,
    areaServed: { "@type": "Place", name: "Worldwide" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "pt" ? "Planos Hertwave" : "Hertwave Plans",
      itemListElement: offers,
    },
  }));
};

// "R$ 600" / "$120" → "600" / "120". "Sob consulta" / "Custom quote" → null
const extractPrice = (price: string): string | undefined => {
  const match = price.match(/[\d.,]+/);
  if (!match) return undefined;
  return match[0].replace(/\./g, "").replace(",", ".");
};

// ============================================
// FAQPage - gera rich result com perguntas expandíveis no Google
// ============================================
export const faqSchema = (dict: Dictionary) => ({
  "@type": "FAQPage",
  mainEntity: dict.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
});
