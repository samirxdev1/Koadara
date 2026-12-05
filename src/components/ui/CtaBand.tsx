import Link from "next/link";
import { CTA, site, whatsappHref } from "@/config/site";
import { ArrowUpRight, Whatsapp } from "@/components/icons";
import Reveal from "@/components/ui/Reveal";
import Blueprint from "@/components/ui/Blueprint";

const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about a project.`);

/**
 * The closing call-to-action used at the foot of every inner page.
 * Server-rendered, two primary CTAs, accent used sparingly.
 */
export default function CtaBand({
  title,
  description,
  eyebrow = "Next step",
}: {
  title: string;
  description: string;
  eyebrow?: string;
}) {
  return (
    <section className="section">
      <div className="shell">
        <Reveal>
          <div className="card card-ink card-grain relative overflow-hidden">
            <Blueprint className="opacity-[0.12]" fade={false} />
            <div className="relative grid gap-8 p-7 md:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14 lg:p-12">
              <div>
                <p className="label text-white/50">{eyebrow}</p>
                <h2 className="display-2 mt-5 max-w-[20ch] text-bg">{title}</h2>
                <p className="mt-4 max-w-[52ch] text-[14px] leading-relaxed text-white/60">
                  {description}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link href={CTA.primary.href} className="btn btn-light">
                  {CTA.primary.label}
                  <ArrowUpRight size={15} />
                </Link>
                <a
                  href={WA ?? CTA.primary.href}
                  {...(WA ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="btn btn-outline-ink"
                >
                  <Whatsapp size={16} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
