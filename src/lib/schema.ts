import { site, SERVICES, PRODUCTS, type ServiceSlug } from "@/config/site";

export const SITE_URL = site.url;
export const ORG_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;
export const LOGO_URL = `${site.url}/icon.png`;

/** Organisation — remote-first, so `address` is intentionally omitted. */
export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
      width: 512,
      height: 512,
    },
    email: site.email,
    description: site.description,
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "AdministrativeArea", name: site.region },
    ],
    knowsAbout: [
      "Website development",
      "Software development",
      "AI automation",
      "AI calling agents",
      "WhatsApp automation",
    ],
    sameAs: site.socials.map((social) => social.href),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function serviceSchema(slug: ServiceSlug) {
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) return null;
  return {
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.summary,
    url: `${site.url}/services/${service.slug}`,
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "AdministrativeArea", name: site.region },
    ],
  };
}

export function softwareApplicationSchema(slug: string) {
  const product = PRODUCTS.find((item) => item.slug === slug);
  if (!product) return null;
  return {
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: product.summary,
    url: `${site.url}${product.href}`,
    publisher: { "@id": ORG_ID },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: "0",
      description: "Custom scoped — request a quote",
    },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.href === "/" ? "" : item.href}`,
    })),
  };
}

export function articleSchema(post: {
  title: string;
  description: string;
  slug: string;
  date: string;
}) {
  return {
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": ORG_ID },
  };
}

/** Wrap any set of schema nodes in a single @graph document. */
export function graph(...nodes: (object | null)[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  };
}
