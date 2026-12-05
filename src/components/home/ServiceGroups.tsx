import Link from "next/link";
import type { ReactNode } from "react";
import { SERVICE_GROUPS, SERVICES, type ServiceSlug } from "@/config/site";
import {
  ArrowUpRight,
  Bot,
  Code,
  Film,
  Palette,
  Share,
  Terminal,
  Whatsapp,
} from "@/components/icons";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Waveform from "@/components/ui/Waveform";
import { LogoMark } from "@/components/ui/Logo";

const ICONS: Record<ServiceSlug, ReactNode> = {
  "website-development": <Code size={17} />,
  "software-development": <Terminal size={17} />,
  "ai-automation": <Bot size={17} />,
  "graphic-design": <Palette size={17} />,
  "video-editing": <Film size={17} />,
  "social-media-management": <Share size={17} />,
};

function bySlug(slug: ServiceSlug) {
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service slug: ${slug}`);
  return service;
}

/** Sub-heading for one of the three practice groups. */
function GroupHead({
  label,
  summary,
}: {
  label: string;
  summary: string;
}) {
  return (
    <div className="mb-5 flex flex-col gap-2 border-b border-border pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
      <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-text">
        {label}
      </h3>
      <p className="mono max-w-[52ch] sm:text-right">{summary}</p>
    </div>
  );
}

function BuildCard({
  slug,
  index,
  className,
}: {
  slug: ServiceSlug;
  index: string;
  className?: string;
}) {
  const service = bySlug(slug);
  return (
    <article
      className={`card card-lift group flex h-full flex-col justify-between p-6 md:p-8 ${className ?? ""}`}
    >
      <div className="flex items-start justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-border bg-bg text-text transition-colors duration-500 group-hover:border-text group-hover:bg-text group-hover:text-bg">
          {ICONS[slug]}
        </span>
        <span className="mono tabular-nums">{index}</span>
      </div>

      <div className="mt-12">
        <h4 className="display-3">{service.title}</h4>
        <p className="mt-3 max-w-[44ch] text-[13.5px] leading-relaxed text-muted">
          {service.summary} We scope it against your keyword:{" "}
          <span className="text-text">{service.keyword}</span>.
        </p>
      </div>

      <Link
        href={`/services/${service.slug}`}
        className="mt-8 flex items-center justify-between border-t border-border pt-5 text-[13px] text-text"
      >
        <span className="link-line">Explore {service.title.toLowerCase()}</span>
        <span className="arrow-chip !h-8 !w-8">
          <ArrowUpRight size={14} />
        </span>
      </Link>
    </article>
  );
}

const CREATE_TAGS: Record<string, string[]> = {
  "graphic-design": ["Brand systems", "Ad creative", "Packaging"],
  "video-editing": ["Short-form", "Product film", "Captions"],
  "social-media-management": ["Planning", "Publishing", "Reporting"],
};

export default function ServiceGroups() {
  const build = SERVICE_GROUPS.find((group) => group.id === "build")!;
  const automate = SERVICE_GROUPS.find((group) => group.id === "automate")!;
  const create = SERVICE_GROUPS.find((group) => group.id === "create")!;
  const aiAutomation = bySlug("ai-automation");
  const createServices = SERVICES.filter((service) => service.group === "create");

  return (
    <section id="services" className="section scroll-mt-24 border-t border-border">
      <div className="shell">
        <SectionHead
          index="01"
          label="Services"
          title="Three practices, run by one team."
          description="We build the systems, automate the repeat work, then make the result look right — without handing you between three vendors."
          action={
            <Link href="/services" className="link-line text-[13px] text-text">
              All services
            </Link>
          }
        />

        <div className="space-y-14 md:space-y-20">
          {/* ── Build — two weighted cards ── */}
          <div>
            <GroupHead label={build.label} summary={build.summary} />
            <div className="grid grid-cols-12 gap-3 md:gap-4">
              <Reveal className="col-span-12 md:col-span-7">
                <BuildCard slug="website-development" index="01" />
              </Reveal>
              <Reveal className="col-span-12 md:col-span-5" delay={70}>
                <BuildCard slug="software-development" index="02" />
              </Reveal>
            </div>
          </div>

          {/* ── Automate with AI — wide engine panel ── */}
          <div>
            <GroupHead label={automate.label} summary={automate.summary} />
            <Reveal>
              <div className="card card-ink card-grain">
                <div className="grid gap-10 p-6 md:p-9 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
                  <div className="flex flex-col justify-between gap-8">
                    <div>
                      <span className="label text-white/55">
                        {automate.label}
                      </span>
                      <h4 className="display-3 mt-5 max-w-[22ch] text-bg">
                        {aiAutomation.title} that answers, qualifies and logs the
                        outcome.
                      </h4>
                      <p className="mt-4 max-w-[46ch] text-[13.5px] leading-relaxed text-white/55">
                        Custom agents built on your data and wired into your CRM,
                        calendar and messaging — for{" "}
                        <span className="text-bg">{aiAutomation.keyword}</span>{" "}
                        work.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link href="/services/ai-automation" className="btn btn-light btn-sm">
                        AI automation service
                        <ArrowUpRight size={14} />
                      </Link>
                      <Link
                        href="/products"
                        className="btn btn-outline-ink btn-sm"
                      >
                        See the products
                      </Link>
                    </div>
                  </div>

                  {/* wiring diagram */}
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-[16px] border border-white/10 bg-white/[0.03] p-4 md:gap-5 md:p-5">
                    <ul className="space-y-2">
                      {[
                        { icon: <Whatsapp size={13} />, label: "WhatsApp" },
                        { icon: <Bot size={13} />, label: "Inbound call" },
                        { icon: <Code size={13} />, label: "Web form" },
                      ].map((channel) => (
                        <li
                          key={channel.label}
                          className="flex items-center gap-2.5 rounded-[10px] border border-white/10 px-3 py-2 text-[12px] text-white/60"
                        >
                          <span className="text-accent-soft">{channel.icon}</span>
                          {channel.label}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col items-center gap-2 px-1">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-accent-soft">
                        <LogoMark size={16} />
                      </span>
                      <Waveform bars={7} className="h-4 w-9 text-accent-soft/80" />
                    </div>

                    <ul className="space-y-2">
                      {["Book slot", "Update CRM", "Send follow-up"].map((action) => (
                        <li
                          key={action}
                          className="flex items-center justify-between gap-2 rounded-[10px] border border-white/10 px-3 py-2 text-[12px] text-white/60"
                        >
                          {action}
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-accent-soft"
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ── Create — an index, not a card row ── */}
          <div>
            <GroupHead label={create.label} summary={create.summary} />
            <div className="border-t border-border">
              {createServices.map((service, index) => (
                <Reveal key={service.slug} delay={index * 50}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-border py-6 transition-colors md:grid-cols-[64px_1fr_auto_auto] md:gap-8"
                  >
                    <span className="mono tabular-nums text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0">
                      <span className="flex items-center gap-3">
                        <span className="text-accent">{ICONS[service.slug]}</span>
                        <span className="font-display text-[19px] tracking-[-0.02em] transition-transform duration-500 ease-smooth group-hover:translate-x-1 md:text-[22px]">
                          {service.title}
                        </span>
                      </span>
                      <span className="mt-2 block max-w-[52ch] text-[13px] leading-relaxed text-muted">
                        {service.summary}
                      </span>
                    </span>

                    <span className="hidden flex-wrap justify-end gap-1.5 md:flex">
                      {(CREATE_TAGS[service.slug] ?? []).map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </span>

                    <span className="arrow-chip">
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
