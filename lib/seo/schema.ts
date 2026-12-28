import { faqs } from "@/data/faq"
import { services } from "@/data/services"
import { siteConfig } from "@/data/site"
import { SITE_URL } from "@/lib/seo/metadata"

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE_URL}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: SITE_URL,
    telephone: "+421917349360",
    image: `${SITE_URL}/logo.png`,
    logo: `${SITE_URL}/logo.png`,
    slogan: siteConfig.slogan,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Trebišov",
      addressRegion: "Košický kraj",
      addressCountry: "SK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 48.6286,
      longitude: 21.7195,
    },
    areaServed: [
      { "@type": "City", name: "Trebišov" },
      { "@type": "AdministrativeArea", name: "Okres Trebišov" },
      { "@type": "City", name: "Košice" },
      { "@type": "AdministrativeArea", name: "Okres Košice-okolie" },
      { "@type": "Country", name: "Slovensko" },
    ],
    knowsAbout: [
      "Zemné a výkopové práce",
      "Búracie práce",
      "Dovoz a odvoz sypkých materiálov",
      "Prípojky na kľúč",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Služby Kopnem ti",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+421917349360",
      contactType: "customer service",
      areaServed: "SK",
      availableLanguage: ["Slovak"],
    },
    priceRange: "€€",
  }
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: siteConfig.name,
    url: SITE_URL,
    inLanguage: "sk-SK",
    publisher: { "@id": `${SITE_URL}/#business` },
  }
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function areaSchema(name: string, path: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Zemné a výkopové práce — ${name}`,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: {
      "@type": "Place",
      name,
    },
    serviceType: "Výkopové a zemné práce",
  }
}

export function servicesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Služby Kopnem ti",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: [
          { "@type": "City", name: "Trebišov" },
          { "@type": "City", name: "Košice" },
          { "@type": "Country", name: "Slovensko" },
        ],
        serviceType: service.title,
      },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}
