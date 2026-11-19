import Link from "next/link";
import { ArrowUpRight, Blocks, Headphones, PenTool } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const SERVICES = [
  {
    icon: <Headphones size={20} />,
    title: "AI calling agents",
    body: "A voice agent that answers, qualifies and books — trained on your process and synced to your CRM.",
    href: "/ai-calling-agent",
    cta: "See how it works",
  },
  {
    icon: <Blocks size={20} />,
    title: "Product engineering",
    body: "Web apps, SaaS platforms and internal tools, built end to end by the people who designed them.",
    href: "/#work",
    cta: "See selected work",
  },
  {
    icon: <PenTool size={20} />,
    title: "Interface design",
    body: "Design systems and product UI that stay usable as the product grows — shipped as code, not screenshots.",
    href: "/#contact",
    cta: "Start a project",
  },
];

export default function Services() {
  return (
    <section id="capabilities" className="scroll-mt-24 py-16 md:py-24">
      <div className="shell">
        <div className="max-w-[52ch]">
          <p className="text-[13px] uppercase tracking-[0.14em] text-muted">What we do</p>
          <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.04em]">
            Three things, done properly.
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-muted">
            No departments and no handoffs. The same people carry a project from
            the first sketch to production.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 70}>
              <Link
                href={service.href}
                className="group flex h-full flex-col justify-between gap-8 rounded-[22px] border border-line bg-surface p-7 transition-colors duration-500 hover:border-line-strong md:p-8"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-paper text-ink">
                  {service.icon}
                </span>
                <div>
                  <h3 className="text-[20px] tracking-[-0.02em]">{service.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                    {service.body}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[14px] text-ink">
                  {service.cta}
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-500 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
