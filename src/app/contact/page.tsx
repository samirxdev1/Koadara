import type { Metadata } from "next";
import Link from "next/link";
import { CTA, site, whatsappHref } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Contact from "@/components/home/Contact";
import FaqBlock from "@/components/sections/FaqBlock";
import CtaBand from "@/components/ui/CtaBand";
import { ArrowUpRight, Whatsapp } from "@/components/icons";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact" },
];

const NEXT_STEPS = [
  {
    title: "We reply within one working day",
    body: "A person reads your brief and replies with the right questions — not an automated acknowledgement.",
  },
  {
    title: "A free 30-minute consultation",
    body: "We talk through the problem, the constraints and what success looks like. No pitch deck.",
  },
  {
    title: "A written scope and fixed price",
    body: "You get a clear scope, a milestone timeline and a fixed price before any work starts.",
  },
];

const CONTACT_FAQS = [
  {
    q: "What should I include in the brief?",
    a: "What the business does, the problem you want solved, and roughly what a good outcome looks like. If you already have a site or a system, a link helps. A few sentences is enough to start.",
  },
  {
    q: "Is the consultation really free?",
    a: "Yes. The first call is a conversation, not a sales pitch. You leave with a clearer idea of the scope even if you decide not to work with us.",
  },
  {
    q: "How do you handle payment and contracts?",
    a: "We agree a fixed price for the first working version, split into milestones, and put it in a written contract. Payments and invoicing are set up for both Indian and international clients.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes, on request. Send yours before the first call and we will review it, or we can use a standard mutual NDA.",
  },
];

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Book a free consultation with Kodeara or chat on WhatsApp. Tell us what you are building and we will reply with the right questions and a plain scope.",
  path: "/contact",
  eyebrow: "Contact",
  keywords: [
    "AI automation agency India",
    "software development company Gujarat",
    "book AI consultation India",
  ],
});

export default function ContactPage() {
  const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about a project.`);

  return (
    <>
      <JsonLd data={graph(faqSchema(CONTACT_FAQS), breadcrumbSchema(breadcrumbs))} />

      <PageHero
        eyebrow={`Contact · ${site.city}, ${site.region}`}
        title="Start with a conversation, not a contract."
        lede="Tell us what you are building and where it is stuck. We reply within one working day with the right questions and an honest view on whether we are the right fit."
        breadcrumbs={breadcrumbs}
        actions={
          <>
            <Link href={CTA.primary.href} className="btn btn-primary">
              {CTA.primary.label}
              <ArrowUpRight size={15} />
            </Link>
            <a
              href={WA ?? `mailto:${site.email}`}
              {...(WA ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="btn btn-ghost"
            >
              <Whatsapp size={16} />
              Chat on WhatsApp
            </a>
          </>
        }
      />

      {/* ── What happens next ── */}
      <section className="border-t border-border pt-12 md:pt-16">
        <div className="shell">
          <Reveal className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {NEXT_STEPS.map((step, index) => (
              <div key={step.title} className="card flex h-full flex-col gap-4 p-6">
                <span className="mono tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="display-3">{step.title}</h2>
                <p className="text-[13.5px] leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Contact />

      <FaqBlock
        index="02"
        title="Before you write."
        faqs={CONTACT_FAQS}
      />

      <CtaBand
        eyebrow="Still deciding"
        title="Not ready to talk yet?"
        description="Explore the services and products first. When you are ready, the door is the same one — a free consultation and a plain scope."
      />

      <section className="section pt-0">
        <div className="shell">
          <Reveal>
            <p className="mono">
              Prefer email? Write to{" "}
              <a href={`mailto:${site.email}`} className="link-line text-text">
                {site.email}
              </a>{" "}
              · or browse{" "}
              <Link href="/services" className="link-line text-text">
                services
              </Link>{" "}
              and{" "}
              <Link href="/products" className="link-line text-text">
                products
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
