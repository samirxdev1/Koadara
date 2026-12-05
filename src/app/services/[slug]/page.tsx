import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA, SERVICE_GROUPS, SERVICES, site, whatsappHref } from "@/config/site";
import { SERVICE_CONTENT, SERVICE_SLUGS } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graph, serviceSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import ProcessStrip from "@/components/sections/ProcessStrip";
import FaqBlock from "@/components/sections/FaqBlock";
import CtaBand from "@/components/ui/CtaBand";
import { ArrowUpRight, Check, Whatsapp } from "@/components/icons";

type Params = { slug: string };

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const content = SERVICE_CONTENT[params.slug as keyof typeof SERVICE_CONTENT];
  if (!content) return {};
  return buildMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: `/services/${content.slug}`,
    eyebrow: "Service",
    keywords: [content.metaTitle.toLowerCase()],
  });
}

export default function ServicePage({ params }: { params: Params }) {
  const content = SERVICE_CONTENT[params.slug as keyof typeof SERVICE_CONTENT];
  if (!content) notFound();

  const service = SERVICES.find((item) => item.slug === content.slug)!;
  const group = SERVICE_GROUPS.find((item) => item.id === service.group)!;
  const related = content.related.map(
    (slug) => SERVICES.find((item) => item.slug === slug)!
  );

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.title, href: `/services/${content.slug}` },
  ];

  const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about ${service.title}.`);

  return (
    <>
      <JsonLd
        data={graph(
          serviceSchema(content.slug),
          faqSchema(content.faqs),
          breadcrumbSchema(breadcrumbs)
        )}
      />

      <PageHero
        eyebrow={`${group.label} · ${site.region}, India`}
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
            <span className="label">At a glance</span>
            <ul className="mt-5 space-y-3">
              {content.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3 text-[13.5px] leading-snug">
                  <Check size={15} className="mt-0.5 shrink-0 text-accent" />
                  <span className="text-text">{outcome}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-border pt-5">
              <span className="label">Typical starting point</span>
              <p className="mt-2 text-[13.5px] text-text">
                A 30-minute call and a written, fixed-price scope before any work
                begins.
              </p>
            </div>
          </div>
        }
      />

      {/* ── What this covers ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <div className="grid grid-cols-12 gap-8 md:gap-12">
            <Reveal className="col-span-12 lg:col-span-4">
              <SectionLabel index="01" label="Overview" />
              <h2 className="display-2 mt-5 max-w-[18ch]">
                What {service.title.toLowerCase()} covers.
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

      {/* ── What you get ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <Reveal className="mb-9 border-b border-border pb-7">
            <SectionLabel index="02" label="Deliverables" />
            <h2 className="display-2 mt-5 max-w-[20ch]">What you get.</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-px overflow-hidden border-t border-border sm:grid-cols-2">
            {content.deliverables.map((item, index) => (
              <Reveal key={item.title} delay={index * 50}>
                <div className="flex h-full flex-col gap-4 border-b border-border py-7 sm:pr-8">
                  <div className="flex items-center gap-3">
                    <span className="mono tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-border" />
                  </div>
                  <h3 className="display-3">{item.title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessStrip
        index="03"
        label="How we work"
        title="Four steps, no surprises."
        description={`The same process runs behind every ${service.title.toLowerCase()} engagement.`}
      />

      {/* ── Related ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <Reveal className="mb-9 border-b border-border pb-7">
            <SectionLabel index="04" label="Related" />
            <h2 className="display-2 mt-5 max-w-[20ch]">Often paired with.</h2>
          </Reveal>

          <div className="grid grid-cols-12 gap-3 md:gap-4">
            {related.map((item, index) => (
              <Reveal
                key={item.slug}
                className="col-span-12 sm:col-span-6 lg:col-span-4"
                delay={index * 50}
              >
                <Link
                  href={`/services/${item.slug}`}
                  className="card card-lift group flex h-full flex-col justify-between gap-8 p-6"
                >
                  <div>
                    <span className="mono">{`0${index + 1}`}</span>
                    <h3 className="display-3 mt-4">{item.title}</h3>
                    <p className="mt-3 text-[13px] leading-relaxed text-muted">
                      {item.summary}
                    </p>
                  </div>
                  <span className="flex items-center justify-between border-t border-border pt-4 text-[13px] text-text">
                    <span className="link-line">Read more</span>
                    <span className="arrow-chip !h-8 !w-8">
                      <ArrowUpRight size={14} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqBlock
        index="05"
        title={`${service.title} questions, answered.`}
        faqs={content.faqs}
      />

      <CtaBand
        title={`Planning a ${service.title.toLowerCase()} project?`}
        description="Send a short brief and we will reply with the right questions, a rough scope and a fixed price for the first version."
      />
    </>
  );
}
