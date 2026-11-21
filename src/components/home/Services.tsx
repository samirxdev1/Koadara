import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/icons";
import { SERVICES } from "@/constants/site";

export default function Services() {
  return (
    <section id="services" className="section scroll-mt-20 border-b border-line">
      <div className="shell">
        <SectionHeading
          label="What we build"
          title="Four things, done properly."
          intro="Most of our work is one of these four. If yours is not on the list, say so on WhatsApp — we will tell you honestly whether we are the right studio."
        />

        <ol className="mt-12 border-t border-line">
          {SERVICES.map((service, i) => (
            <Reveal as="li" key={service.number} delay={i * 60}>
              <div className="group grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-8 md:py-9">
                <p className="text-[13px] font-medium tabular-nums text-muted md:col-span-1">
                  {service.number}
                </p>

                <h3 className="h3 md:col-span-4">{service.title}</h3>

                <p className="body max-w-[54ch] text-muted md:col-span-6">
                  {service.outcome}
                </p>

                <div className="md:col-span-1 md:text-right">
                  {service.href ? (
                    <Link
                      href={service.href}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      <span aria-hidden="true">View</span>
                      <ArrowRight size={15} />
                      <span className="sr-only">{service.linkLabel}</span>
                    </Link>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
