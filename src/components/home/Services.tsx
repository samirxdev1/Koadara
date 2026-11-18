import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const SERVICES = [
  {
    title: "AI calling agents",
    body: "A voice agent that answers, qualifies and books — trained on your process, writing back to your CRM.",
    href: "/ai-calling-agent",
    action: "See the agent",
  },
  {
    title: "Product engineering",
    body: "Web apps, SaaS platforms and internal tools, built end-to-end by the people who designed them.",
    href: "/#work",
    action: "Selected work",
  },
  {
    title: "Interface design",
    body: "Design systems and product UI that stay usable as the product grows — shipped as code, not screenshots.",
    href: "/#contact",
    action: "Start a project",
  },
];

/**
 * What we do — three services as a single list, not a grid of cards.
 */
export default function Services() {
  return (
    <section id="capabilities" className="section scroll-mt-24">
      <div className="shell">
        <SectionHeading
          label="What we do"
          title="Three things, done properly."
          description="No departments, no handoffs. The same people carry a project from first sketch to production."
        />

        <div className="bento overflow-hidden">
          {SERVICES.map((service) => (
            <Reveal key={service.title}>
              <Link
                href={service.href}
                className="group grid grid-cols-1 items-baseline gap-3 border-b border-line px-6 py-7 transition-colors duration-500 hover:bg-surface md:grid-cols-12 md:gap-8 md:px-8 md:py-8"
              >
                <h3 className="text-[clamp(1.15rem,1.6vw,1.4rem)] tracking-[-0.03em] md:col-span-4">
                  {service.title}
                </h3>
                <p className="max-w-[52ch] text-[13.5px] leading-relaxed text-muted md:col-span-6">
                  {service.body}
                </p>
                <span className="flex items-center gap-2 whitespace-nowrap font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted transition-colors duration-500 group-hover:text-ink md:col-span-2 md:justify-end">
                  <span className="hidden sm:inline">{service.action}</span>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 transition-transform duration-500 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}

          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 bg-surface px-6 py-5 md:px-8">
              <p className="text-[12.5px] text-muted">
                Most projects start with a two-week build, not a six-month
                discovery phase.
              </p>
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 text-[12.5px] text-ink"
              >
                <span className="link-line">Tell us what you&apos;re building</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-500 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
