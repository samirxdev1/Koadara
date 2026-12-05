/**
 * ============================================================================
 * KODEARA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Every brand-level fact lives here: name, domain, contact details, social
 * links, navigation and the canonical service / product catalogue.
 *
 * A rename or domain change must be a one-file edit. Nothing else in the
 * codebase may hardcode the brand name, domain, email or phone.
 * ============================================================================
 */

/** Colours extracted from the brand assets (see audit). */
export const BRAND_COLORS = {
  /** Logo mark — sampled from /public/icon.png and /public/favicon.png */
  logoIndigo: "#2B2F4A",
  /** Accent periwinkle found in /public/og.png */
  accentSoft: "#C9BEFF",
  /** Brand paper + ink from /public/og.png */
  paper: "#F1F0EA",
  ink: "#0D0E0F",
} as const;

/**
 * The brand domain — the single literal that a rename needs to change.
 * `NEXT_PUBLIC_SITE_DOMAIN` overrides it in any environment.
 */
const SITE_DOMAIN = process.env.NEXT_PUBLIC_SITE_DOMAIN ?? "kodeara.in";

export const site = {
  name: "Kodeara",
  /** Short form used in tight spots (footer wordmark, etc.) */
  shortName: "Kodeara",
  tagline: "AI and software systems for growing businesses",
  domain: SITE_DOMAIN,
  url: `https://${SITE_DOMAIN}`,

  /**
   * TODO(brand): confirm the canonical host. Set to true when the production
   * domain serves without the `www.` prefix (next.config redirects www → apex).
   */
  canonicalHostWithoutWww: true,

  /* ---------------------------------------------------------------- contact */
  email: "hello@kodeara.in",
  /** TODO(brand): supply the business phone number. Leave "" until confirmed. */
  phone: "",
  /**
   * TODO(brand): supply the WhatsApp number in full international format,
   * digits only (e.g. "919876543210"). The "Chat on WhatsApp" CTA falls back
   * to the contact page until this is set.
   */
  whatsapp: "",

  /* --------------------------------------------------------------- location */
  /** Kodeara works fully remotely — no street address is published. */
  remote: true,
  region: "Gujarat",
  city: "Godhra",
  country: "India",
  regionCode: "IN-GJ",
  timezone: "IST · UTC+5:30",

  /* ----------------------------------------------------------------- social */
  socials: [
    { label: "X / Twitter", href: "https://x.com/kodeara_in" },
    { label: "GitHub", href: "https://github.com/kodeara" },
    { label: "Instagram", href: "https://www.instagram.com/kodeara/" },
  ] as const,

  /* ------------------------------------------------ default SEO description */
  description:
    "Kodeara is a technology company from Gujarat, India. We build websites, software and AI automation — including our own AI calling agent and WhatsApp automation products.",
} as const;

/* ========================================================================== */
/*  CTA COPY — the two primary calls to action                                */
/* ========================================================================== */
export const CTA = {
  primary: { label: "Book a free consultation", href: "/contact" },
  whatsapp: { label: "Chat on WhatsApp" },
} as const;

/** WhatsApp deep link, or null when no number is configured yet. */
export function whatsappHref(message?: string): string | null {
  const number = site.whatsapp.replace(/[^\d]/g, "");
  if (!number) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}

/* ========================================================================== */
/*  SERVICE CATALOGUE — three groups, six indexable services                  */
/* ========================================================================== */

export type ServiceGroupId = "build" | "automate" | "create";

export type ServiceSlug =
  | "website-development"
  | "software-development"
  | "ai-automation"
  | "graphic-design"
  | "video-editing"
  | "social-media-management";

export const SERVICE_GROUPS: {
  id: ServiceGroupId;
  /** Mono label shown above the group */
  label: string;
  /** One-line promise for the group */
  summary: string;
}[] = [
  {
    id: "build",
    label: "Build",
    summary: "Sites and software engineered to carry real traffic and real money.",
  },
  {
    id: "automate",
    label: "Automate with AI",
    summary: "Agents and automations that answer, qualify and follow up for you.",
  },
  {
    id: "create",
    label: "Create",
    summary: "Design and content that make the product look as good as it runs.",
  },
];

export const SERVICES: {
  slug: ServiceSlug;
  group: ServiceGroupId;
  /** Nav + card title */
  title: string;
  /** Short line used in lists */
  summary: string;
  /** Primary keyword this page targets */
  keyword: string;
}[] = [
  {
    slug: "website-development",
    group: "build",
    title: "Website Development",
    summary:
      "Fast, accessible marketing sites and storefronts that rank and convert.",
    keyword: "website development company in Gujarat",
  },
  {
    slug: "software-development",
    group: "build",
    title: "Software Development",
    summary:
      "Web apps, dashboards and internal tools built to scale without rewrites.",
    keyword: "software development company Gujarat",
  },
  {
    slug: "ai-automation",
    group: "automate",
    title: "AI Automation",
    summary:
      "Custom agents and workflows that take the repetitive work off your team.",
    keyword: "AI automation agency India",
  },
  {
    slug: "graphic-design",
    group: "create",
    title: "Graphic Design",
    summary:
      "Brand systems, ad creative and product visuals with a consistent spine.",
    keyword: "graphic design company Gujarat",
  },
  {
    slug: "video-editing",
    group: "create",
    title: "Video Editing",
    summary:
      "Short-form and product video edited for retention, not just resolution.",
    keyword: "video editing services India",
  },
  {
    slug: "social-media-management",
    group: "create",
    title: "Social Media Management",
    summary:
      "Planning, posting and reporting that compound into an audience you own.",
    keyword: "social media management for small business India",
  },
];

/* ========================================================================== */
/*  PRODUCT CATALOGUE — two SaaS products we run ourselves                    */
/* ========================================================================== */

export type ProductSlug = "ai-calling-agent" | "whatsapp-automation";

export const PRODUCTS: {
  slug: ProductSlug;
  name: string;
  summary: string;
  href: string;
}[] = [
  {
    slug: "ai-calling-agent",
    name: "AI Calling Agent",
    summary:
      "A voice agent that answers every call, qualifies the lead and writes the outcome into your CRM.",
    href: "/products/ai-calling-agent",
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp Automation",
    summary:
      "Order updates, reminders and support replies that run on WhatsApp without a person typing.",
    href: "/products/whatsapp-automation",
  },
];

/* ========================================================================== */
/*  NAVIGATION                                                                */
/* ========================================================================== */

export const primaryNav: {
  label: string;
  href: string;
  children?: { label: string; href: string; note?: string }[];
}[] = [
  {
    label: "Services",
    href: "/services",
    children: SERVICES.map((service) => ({
      label: service.title,
      href: `/services/${service.slug}`,
      note: service.summary,
    })),
  },
  {
    label: "Products",
    href: "/products",
    children: PRODUCTS.map((product) => ({
      label: product.name,
      href: product.href,
      note: product.summary,
    })),
  },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];
