import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { CTA, PRODUCTS, site, whatsappHref } from "@/config/site";
import {
  PRODUCT_CONTENT,
  PRODUCT_SLUGS,
  type ProductIconKey,
} from "@/content/products";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  softwareApplicationSchema,
} from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import ProcessStrip from "@/components/sections/ProcessStrip";
import FaqBlock from "@/components/sections/FaqBlock";
import CtaBand from "@/components/ui/CtaBand";
import AiCallConsole from "@/components/home/AiCallConsole";
import WhatsAppMockup from "@/components/product/WhatsAppMockup";
import {
  ArrowUpRight,
  Bell,
  Bot,
  Calendar,
  Clock,
  Database,
  Globe,
  Messages,
  Phone,
  Shield,
  TrendingUp,
  type IconProps,
  Users,
  Whatsapp,
} from "@/components/icons";

type Params = { slug: string };

const FEATURE_ICONS: Record<ProductIconKey, ComponentType<IconProps>> = {
  phone: Phone,
  bot: Bot,
  workflow: Globe,
  database: Database,
  shield: Shield,
  clock: Clock,
  messages: Messages,
  bell: Bell,
  calendar: Calendar,
  users: Users,
  trending: TrendingUp,
  globe: Globe,
};

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const content = PRODUCT_CONTENT[params.slug as keyof typeof PRODUCT_CONTENT];
  if (!content) return {};
  return buildMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: `/products/${content.slug}`,
    eyebrow: "Product",
    keywords: [content.metaTitle.toLowerCase(), "Kodeara product"],
  });
}

export default function ProductPage({ params }: { params: Params }) {
  const content = PRODUCT_CONTENT[params.slug as keyof typeof PRODUCT_CONTENT];
  if (!content) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: content.name, href: `/products/${content.slug}` },
  ];

  const WA = whatsappHref(`Hi ${site.name}, I'd like to know more about ${content.name}.`);

  const mockup =
    content.slug === "ai-calling-agent" ? <AiCallConsole /> : <WhatsAppMockup />;

  return (
    <>
      <JsonLd
        data={graph(
          softwareApplicationSchema(content.slug),
          faqSchema(content.faqs),
          breadcrumbSchema(breadcrumbs)
        )}
      />

      <PageHero
        eyebrow={`Product · ${content.name}`}
        title={content.h1}
        lede={content.intro}
        breadcrumbs={breadcrumbs}
        actions={
          <>
            <Link href={CTA.primary.href} className="btn btn-primary">
              {CTA.primary.label}
              <ArrowUpRight size={15} />
            </Link>
            <a
              href={WA ?? CTA.primary.href}
              {...(WA ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="btn btn-ghost"
            >
              <Whatsapp size={16} />
              Chat on WhatsApp
            </a>
          </>
        }
        aside={
          <div className="card card-soft p-6 md:p-7">
            <div className="flex items-center justify-between">
              <span className="label">Product demo</span>
              <span className="chip">SaaS</span>
            </div>
            <div className="mt-5">{mockup}</div>
            <p className="mono mt-4 text-center">
              Illustrative interface · sample data
            </p>
          </div>
        }
      />

      {/* ── Why it exists ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <div className="grid grid-cols-12 gap-8 md:gap-12">
            <Reveal className="col-span-12 lg:col-span-4">
              <SectionLabel index="01" label="Overview" />
              <h2 className="display-2 mt-5 max-w-[18ch]">
                Why we built {content.name.toLowerCase()}.
              </h2>
            </Reveal>
            <div className="col-span-12 space-y-5 lg:col-span-8">
              {content.overview.map((paragraph, index) => (
                <Reveal key={index} delay={index * 40}>
                  <p className="max-w-[68ch] text-[15px] leading-relaxed text-muted">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <Reveal className="mb-9 border-b border-border pb-7">
            <SectionLabel index="02" label="Features" />
            <h2 className="display-2 mt-5 max-w-[20ch]">What it does.</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.features.map((feature, index) => {
              const Icon = FEATURE_ICONS[feature.icon];
              return (
                <Reveal key={feature.title} delay={index * 40}>
                  <div className="card flex h-full flex-col gap-4 p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-border bg-bg text-text">
                      <Icon size={17} />
                    </span>
                    <h3 className="display-3">{feature.title}</h3>
                    <p className="text-[13.5px] leading-relaxed text-muted">
                      {feature.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Use cases ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <Reveal className="mb-9 border-b border-border pb-7">
            <SectionLabel index="03" label="Use cases" />
            <h2 className="display-2 mt-5 max-w-[20ch]">Where it fits.</h2>
          </Reveal>

          <div className="grid grid-cols-12 gap-px overflow-hidden border-t border-border">
            {content.useCases.map((useCase, index) => (
              <Reveal
                key={useCase.title}
                className="col-span-12 sm:col-span-6"
                delay={index * 50}
              >
                <div className="flex h-full flex-col gap-3 border-b border-border py-7 sm:pr-8">
                  <span className="mono tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display-3">{useCase.title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-muted">
                    {useCase.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessStrip
        index="04"
        label="Rollout"
        title="Two weeks to a working pilot."
        description={`We start with one use case on ${content.name.toLowerCase()}, review the results together, then decide whether to extend.`}
      />

      {/* ── Related ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <Reveal className="mb-9 border-b border-border pb-7">
            <SectionLabel index="05" label="Related" />
            <h2 className="display-2 mt-5 max-w-[20ch]">Goes well with.</h2>
          </Reveal>

          <ul className="border-t border-border">
            {content.related.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex min-h-[44px] items-center justify-between gap-4 border-b border-border py-5"
                >
                  <span className="font-display text-[17px] tracking-[-0.02em] transition-transform duration-500 ease-smooth group-hover:translate-x-1">
                    {item.label}
                  </span>
                  <span className="arrow-chip">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Reveal className="mt-6">
            <p className="mono">
              Browse all{" "}
              <Link href="/products" className="link-line text-text">
                products
              </Link>{" "}
              and{" "}
              <Link href="/services" className="link-line text-text">
                services
              </Link>{" "}
              · {PRODUCTS.length} products · built and run by {site.name}.
            </p>
          </Reveal>
        </div>
      </section>

      <FaqBlock
        index="06"
        title={`${content.name} questions, answered.`}
        faqs={content.faqs}
      />

      <CtaBand
        title={`See ${content.name} on your own data.`}
        description="Book a free consultation and we will scope a two-week pilot against one real use case — no long contract, no licence until it earns it."
      />
    </>
  );
}
