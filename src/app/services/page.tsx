import type { Metadata } from "next";
import Link from "next/link";
import { CTA, SERVICE_GROUPS, SERVICES, site, whatsappHref } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ProcessStrip from "@/components/sections/ProcessStrip";
import FaqBlock from "@/components/sections/FaqBlock";
import CtaBand from "@/components/ui/CtaBand";
import { ArrowUpRight, Whatsapp } from "@/components/icons";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
];

const HUB_FAQS = [
  {
    q: "Do you take on one small project, or only large ones?",
    a: "Both. A single marketing site or one automation flow is a normal engagement for us. We would rather do one thing properly than bundle work you do not need.",
  },
  {
    q: "Can we start with one service and add more later?",
    a: "Yes, and that is usually how it goes. Many clients begin with a website or a single AI use case, then extend into software or design once the first piece is running.",
  },
  {
    q: "How is the work priced?",
    a: "After a short discovery call you get a written scope and a fixed price for the first working version. Anything beyond that scope is quoted separately before it starts.",
  },
  {
    q: "Do you work with businesses outside Gujarat?",
    a: "Yes. We are based in Godhra, Gujarat and work fully remotely with clients across India and abroad, with calls scheduled in your time zone where we can manage it.",
  },
  {
    q: "What do you need from us before starting?",
    a: "A clear idea of the problem, access to any existing systems, and someone on your side who can make decisions. We handle the rest of the scoping in the first week.",
  },
];

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Website and software development, AI automation, graphic design, video editing and social media management from a technology-first team in Gujarat, India.",
  path: "/services",
  eyebrow: "Services",
  keywords: [
    "website development company in Gujarat",
    "software development company Gujarat",
    "AI automation agency India",
    "social media management for small business India",
  ],
});

export default function ServicesPage() {
  const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about a project.`);

  return (
    <>
      <JsonLd data={graph(faqSchema(HUB_FAQS), breadcrumbSchema(breadcrumbs))} />

      <PageHero
        eyebrow={`Services · ${site.region}, India`}
        title="Software, AI and creative work — from one engineering team."
        lede="Three practices under one roof: we build the systems, automate the repeat work, then make the result look right. No hand-offs between three vendors."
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

      {/* ── Three groups, six services ── */}
      <section className="section border-t border-border">
        <div className="shell space-y-14 md:space-y-20">
          {SERVICE_GROUPS.map((group, groupIndex) => {
            const groupServices = SERVICES.filter(
              (service) => service.group === group.id
            );
            return (
              <div key={group.id}>
                <Reveal className="mb-6 flex flex-col gap-2 border-b border-border pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <h2 className="font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-text">
                    {String(groupIndex + 1).padStart(2, "0")} · {group.label}
                  </h2>
                  <p className="mono max-w-[52ch] sm:text-right">{group.summary}</p>
                </Reveal>

                <div className="grid grid-cols-12 gap-3 md:gap-4">
                  {groupServices.map((service, index) => (
                    <Reveal
                      key={service.slug}
                      className={
                        groupServices.length === 2
                          ? "col-span-12 md:col-span-6"
                          : "col-span-12 md:col-span-4"
                      }
                      delay={index * 50}
                    >
                      <Link
                        href={`/services/${service.slug}`}
                        className="card card-lift group flex h-full flex-col justify-between gap-8 p-6 md:p-7"
                      >
                        <div>
                          <span className="mono">{`0${index + 1}`}</span>
                          <h3 className="display-3 mt-4">{service.title}</h3>
                          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                            {service.summary}
                          </p>
                        </div>
                        <span className="flex items-center justify-between border-t border-border pt-5 text-[13px] text-text">
                          <span className="link-line">
                            Explore {service.title.toLowerCase()}
                          </span>
                          <span className="arrow-chip !h-8 !w-8">
                            <ArrowUpRight size={14} />
                          </span>
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ProcessStrip
        index="04"
        label="Process"
        title="Four steps, no surprises."
        description="The same process runs behind every engagement, whichever practice it starts in."
      />

      <FaqBlock
        index="05"
        title="Working with us, answered."
        faqs={HUB_FAQS}
      />

      <CtaBand
        title="Not sure which service you need?"
        description="Describe the problem instead. We will tell you which practice fits it — and say plainly if the answer is none of them."
      />
    </>
  );
}
