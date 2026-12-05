import type { Metadata } from "next";
import Link from "next/link";
import { CTA, site, whatsappHref } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import TeamGrid from "@/components/team/TeamGrid";
import CtaBand from "@/components/ui/CtaBand";
import { ArrowUpRight, Whatsapp } from "@/components/icons";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Team", href: "/team" },
];

const FACTS = [
  { k: "Team", v: "Three people" },
  { k: "Based in", v: `${site.city}, ${site.region}` },
  { k: "Working", v: "Fully remote" },
  { k: "Response", v: "Within one business day" },
];

export const metadata: Metadata = buildMetadata({
  title: "Team",
  description:
    "The three people behind Kodeara — senior builders and designers shipping AI products and software for businesses in India and abroad.",
  path: "/team",
  eyebrow: "Team",
});

export default function TeamPage() {
  const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about a project.`);

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(breadcrumbs))} />

      <PageHero
        eyebrow="Team"
        title="Small team. Senior hands."
        lede="The people in your kickoff are the people writing the code. Three of us, deliberately — that is how the work stays honest, and how feedback reaches the build the same week."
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

      <TeamGrid />

      <CtaBand
        title="Work with the people who build it."
        description="Book a free consultation and you will speak to a founder, not a sales team. Tell us what you are building and we will tell you honestly whether we fit."
      />
    </>
  );
}
