import type { Metadata } from "next";
import Link from "next/link";
import { CTA, SERVICE_GROUPS, site, whatsappHref } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import ProcessStrip from "@/components/sections/ProcessStrip";
import CtaBand from "@/components/ui/CtaBand";
import TeamTeaser from "@/components/home/TeamTeaser";
import { ArrowUpRight, Whatsapp } from "@/components/icons";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
];

const PRINCIPLES = [
  {
    title: "We build the system first.",
    body: "Website, software or agent — the architecture comes before the visuals. If the underlying thing is slow or fragile, no amount of design fixes it.",
  },
  {
    title: "Plain scope, fixed price.",
    body: "You get a written scope and a fixed price for the first working version before any code is written. Anything beyond it is quoted before it starts, not after.",
  },
  {
    title: "Work you can click.",
    body: "Weekly builds you can open in a browser. You review real screens and real call recordings, not a slide about progress.",
  },
  {
    title: "You keep everything.",
    body: "Code, accounts, documentation and data stay with your business. If you ever leave, you take the whole system with you.",
  },
];

const FACTS = [
  { k: "Based in", v: `${site.city}, ${site.region}` },
  { k: "Working", v: "Fully remote, worldwide" },
  { k: "Focus", v: "Software, AI, creative" },
  { k: "Own products", v: "2 in production" },
];

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Kodeara is a technology company from Godhra, Gujarat. We build websites, software and AI automation for businesses in India and abroad — fully remotely.",
  path: "/about",
  eyebrow: "About",
  keywords: [
    "software development company Gujarat",
    "AI automation agency India",
    "website development company in Gujarat",
  ],
});

export default function AboutPage() {
  const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about a project.`);

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(breadcrumbs))} />

      <PageHero
        eyebrow={`About · ${site.region}, India`}
        title="A technology company, not a design shop with a laptop."
        lede="Kodeara builds software and AI systems for Indian small and mid-size businesses and international clients. Where design or content is involved, it exists to make the system work harder — not to be the product."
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
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-border">
            {FACTS.map((fact) => (
              <div key={fact.k} className="bg-surface px-5 py-5">
                <dt className="label">{fact.k}</dt>
                <dd className="mt-2 text-[15px] tracking-[-0.01em] text-text">
                  {fact.v}
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* ── Positioning ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <div className="grid grid-cols-12 gap-8 md:gap-12">
            <Reveal className="col-span-12 lg:col-span-4">
              <SectionLabel index="01" label="What we are" />
              <h2 className="display-2 mt-5 max-w-[18ch]">
                Engineering first, everything else in support.
              </h2>
            </Reveal>
            <div className="col-span-12 space-y-5 lg:col-span-8">
              {[
                "Most businesses we meet have the same shape of problem: something that should run by itself still needs a person, and the website or tool that should be earning its keep is holding them back. We fix that from the engineering side — building the website, the internal tool, or the AI agent that removes the bottleneck.",
                `We run as a small, senior team from ${site.city} in ${site.region}, working fully remotely with clients across India and abroad. There is no office to visit because there does not need to be one: calls, reviews and handover all happen online, in your time zone where we can manage it.`,
                "Three practices sit under one roof. We build the product — websites and software. We automate the repeat work with AI, including our own AI calling agent and WhatsApp automation. And we create the design, video and social content that keeps the product looking and reading like it should. One team, so nothing gets lost between vendors.",
                "We are careful about what we claim. We do not publish numbers we cannot evidence, and we do not pretend to be larger than we are. What you get instead is direct access to the people doing the work, a plain scope, and a system you own outright.",
              ].map((paragraph, index) => (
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

      {/* ── Three practices ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <Reveal className="mb-9 border-b border-border pb-7">
            <SectionLabel index="02" label="What we do" />
            <h2 className="display-2 mt-5 max-w-[20ch]">Three practices, one team.</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {SERVICE_GROUPS.map((group, index) => (
              <Reveal key={group.id} delay={index * 60}>
                <div className="card flex h-full flex-col gap-5 p-6 md:p-7">
                  <span className="mono tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display-3">{group.label}</h3>
                  <p className="text-[13.5px] leading-relaxed text-muted">
                    {group.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <Link href="/services" className="link-line text-[13px] text-text">
              See all services
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Principles ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <Reveal className="mb-9 border-b border-border pb-7">
            <SectionLabel index="03" label="How we work" />
            <h2 className="display-2 mt-5 max-w-[20ch]">Four rules we do not break.</h2>
          </Reveal>

          <div className="grid grid-cols-12 gap-px overflow-hidden border-t border-border">
            {PRINCIPLES.map((principle, index) => (
              <Reveal
                key={principle.title}
                className="col-span-12 sm:col-span-6"
                delay={index * 50}
              >
                <div className="flex h-full flex-col gap-3 border-b border-border py-7 sm:pr-8">
                  <span className="mono tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display-3">{principle.title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-muted">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TeamTeaser />

      <ProcessStrip
        index="06"
        label="Process"
        title="How an engagement runs."
        description="The same four steps run behind every project, whichever practice it starts in."
      />

      <CtaBand
        title="Tell us what you are building."
        description="A short brief is enough. We will reply with the right questions, a rough scope and an honest view on whether AI belongs in what you are planning."
      />
    </>
  );
}
