import type { Metadata } from "next";
import Link from "next/link";
import { CTA, PRODUCTS, site, whatsappHref } from "@/config/site";
import { PRODUCT_CONTENT } from "@/content/products";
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
import ProcessStrip from "@/components/sections/ProcessStrip";
import FaqBlock from "@/components/sections/FaqBlock";
import CtaBand from "@/components/ui/CtaBand";
import AiCallConsole from "@/components/home/AiCallConsole";
import WhatsAppMockup from "@/components/product/WhatsAppMockup";
import { ArrowUpRight, Check, Whatsapp } from "@/components/icons";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
];

const HUB_FAQS = [
  {
    q: "Are these finished products or custom builds?",
    a: "Both, depending on the fit. AI Calling Agent and WhatsApp Automation are ours — running in production today. You can take them as they are, or have the flows adapted to your data and process.",
  },
  {
    q: "Do we need to replace the tools we already use?",
    a: "No. Both products connect to the systems you already run — your calendar, CRM, order data or helpdesk — through a small service layer we build and document.",
  },
  {
    q: "Who owns the data and the setup?",
    a: "You do. The configuration, prompts, integration code and conversation data belong to your business. There is no per-seat licence that grows as you use it more.",
  },
  {
    q: "How do we know it works before committing?",
    a: "We start with a two-week pilot against one real use case on one number or inbox. You hear the calls and read the transcripts before deciding whether to extend.",
  },
  {
    q: "Can one business run both products together?",
    a: "That is the common setup. The voice agent books or qualifies, and WhatsApp Automation sends the confirmation and reminders — both reading and writing to the same systems.",
  },
];

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "AI Calling Agent and WhatsApp Automation — the two products Kodeara builds, runs and maintains itself for businesses across India and abroad.",
  path: "/products",
  eyebrow: "Products",
  keywords: [
    "AI calling agent for business India",
    "WhatsApp automation for business",
    "AI automation agency India",
  ],
});

export default function ProductsPage() {
  const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about your products.`);
  const calling = PRODUCT_CONTENT["ai-calling-agent"];
  const whatsapp = PRODUCT_CONTENT["whatsapp-automation"];

  return (
    <>
      <JsonLd
        data={graph(
          softwareApplicationSchema("ai-calling-agent"),
          softwareApplicationSchema("whatsapp-automation"),
          faqSchema(HUB_FAQS),
          breadcrumbSchema(breadcrumbs)
        )}
      />

      <PageHero
        eyebrow={`Products · ${site.region}, India`}
        title="Software we build, run and answer for."
        lede="Two products of our own — a voice agent and a WhatsApp automation engine — live in production. Take them as they are, or have them shaped to the way your business already works."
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
      />

      {/* ── AI Calling Agent ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <Reveal>
            <article className="card overflow-hidden">
              <div className="grid gap-10 p-6 md:p-9 lg:grid-cols-2 lg:items-center lg:gap-14">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="mono">Product 01</span>
                    <span className="chip">Voice · SaaS</span>
                  </div>
                  <h2 className="display-2 mt-5 max-w-[18ch]">{calling.name}</h2>
                  <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-muted">
                    {calling.intro}
                  </p>

                  <ul className="mt-7 space-y-2.5">
                    {calling.features.slice(0, 4).map((feature) => (
                      <li key={feature.title} className="flex gap-3 text-[13.5px]">
                        <Check size={15} className="mt-0.5 text-accent" />
                        <span>
                          <span className="font-medium text-text">
                            {feature.title}.
                          </span>{" "}
                          <span className="text-muted">{feature.body}</span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/products/${calling.slug}`}
                    className="btn btn-primary mt-8"
                  >
                    See the AI Calling Agent
                    <ArrowUpRight size={15} />
                  </Link>
                </div>

                <div className="lg:pl-4">
                  <AiCallConsole />
                </div>
              </div>
            </article>
          </Reveal>

          {/* ── WhatsApp Automation ── */}
          <Reveal className="mt-4">
            <article className="card overflow-hidden">
              <div className="grid gap-10 p-6 md:p-9 lg:grid-cols-2 lg:items-center lg:gap-14">
                <div className="lg:order-2">
                  <div className="flex items-center gap-3">
                    <span className="mono">Product 02</span>
                    <span className="chip">Messaging · SaaS</span>
                  </div>
                  <h2 className="display-2 mt-5 max-w-[18ch]">{whatsapp.name}</h2>
                  <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-muted">
                    {whatsapp.intro}
                  </p>

                  <ul className="mt-7 space-y-2.5">
                    {whatsapp.features.slice(0, 4).map((feature) => (
                      <li key={feature.title} className="flex gap-3 text-[13.5px]">
                        <Check size={15} className="mt-0.5 text-accent" />
                        <span>
                          <span className="font-medium text-text">
                            {feature.title}.
                          </span>{" "}
                          <span className="text-muted">{feature.body}</span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/products/${whatsapp.slug}`}
                    className="btn btn-primary mt-8"
                  >
                    See WhatsApp Automation
                    <ArrowUpRight size={15} />
                  </Link>
                </div>

                <div className="rounded-[16px] bg-soft/60 p-6 lg:order-1">
                  <WhatsAppMockup />
                  <p className="mono mt-4 text-center">
                    Illustrative interface · sample data
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* catalogue + cross-links */}
          <Reveal className="mt-6">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6">
              <span className="label">Also from the studio</span>
              {PRODUCTS.map((product) => (
                <Link
                  key={product.slug}
                  href={product.href}
                  className="link-line text-[13px] text-text"
                >
                  {product.name}
                </Link>
              ))}
              <Link
                href="/services/ai-automation"
                className="link-line text-[13px] text-text"
              >
                Custom AI automation
              </Link>
              <Link
                href="/services/software-development"
                className="link-line text-[13px] text-text"
              >
                Software development
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ProcessStrip
        index="03"
        label="Rollout"
        title="Live in two weeks, on your own data."
        description="Every product engagement starts with one use case on one channel, measured together before anything scales."
      />

      <FaqBlock
        index="04"
        title="Questions about the products."
        faqs={HUB_FAQS}
      />

      <CtaBand
        title="See a product on your own workflow."
        description="Book a free consultation and we will scope a two-week pilot against one real use case — no long contract and no licence until it earns its place."
      />
    </>
  );
}
