import Link from "next/link";
import { CTA, site, whatsappHref } from "@/config/site";
import { ArrowUpRight, Whatsapp } from "@/components/icons";
import AiCallConsole from "@/components/home/AiCallConsole";
import Blueprint from "@/components/ui/Blueprint";
import Reveal from "@/components/ui/Reveal";

const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about a project.`);

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-[68px] md:pt-[76px]">
      <Blueprint className="h-[620px]" />

      <div className="shell relative pb-14 pt-12 md:pb-20 md:pt-16">
        <div className="grid grid-cols-12 items-start gap-10 lg:gap-12">
          {/* ── Statement ── */}
          <div className="col-span-12 lg:col-span-7">
            <Reveal>
              <p className="label flex flex-wrap items-center gap-2">
                <span aria-hidden="true" className="pulse-dot" />
                Technology studio · {site.region}, India
              </p>
            </Reveal>

            <Reveal delay={60}>
              <h1 data-hero-title className="display-1 mt-7 max-w-[16ch]">
                We build the software and AI systems your business runs on.
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="lede mt-6 max-w-[46ch] text-[15px] md:text-[16.5px]">
                Websites, custom software and AI automation — engineered from{" "}
                {site.city}, {site.region} for businesses across India and abroad.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href={CTA.primary.href} className="btn btn-primary">
                  {CTA.primary.label}
                  <ArrowUpRight size={15} />
                </Link>
                {WA ? <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Whatsapp size={16} />Chat on WhatsApp</a> : <Link href="/products" className="btn btn-ghost">Explore our products<ArrowUpRight size={16} /></Link>}
              </div>
            </Reveal>

            <Reveal delay={240}>
              <dl className="mt-12 grid max-w-[38rem] grid-cols-2 gap-px overflow-hidden border-t border-border pt-6 sm:grid-cols-3">
                {[
                  { k: "Focus", v: "Software & AI" },
                  { k: "Own products", v: "2 SaaS" },
                  { k: "Working from", v: `${site.city}, ${site.region}` },
                ].map((item) => (
                  <div key={item.k} className="pr-4">
                    <dt className="label">{item.k}</dt>
                    <dd className="mt-1.5 text-[14px] tracking-[-0.01em] text-text">
                      {item.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* ── Product visual ── */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal delay={140}>
              <AiCallConsole />
              <p className="mono mt-3 text-[11px]">
                Sample call · AI Calling Agent · see all{" "}
                <Link
                  href="/products"
                  className="link-line text-text"
                >
                  products
                </Link>
              </p>
            </Reveal>
          </div>
        </div>

      </div>
    </section>
  );
}
