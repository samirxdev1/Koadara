import Link from "next/link";
import { CTA, SERVICES, site, whatsappHref } from "@/config/site";
import { LogoMark } from "@/components/ui/Logo";
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Whatsapp,
  XTwitter,
} from "@/components/icons";
import type { ComponentType } from "react";
import type { IconProps } from "@/components/icons";

const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about a project.`);

const SOCIAL_ICONS: Record<string, ComponentType<IconProps>> = {
  "X / Twitter": XTwitter,
  GitHub: Github,
  Instagram: Instagram,
  LinkedIn: Linkedin,
};

const COMPANY_LINKS = [
  { label: "About us", href: "/about" },
  { label: "Our team", href: "/team" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const PRODUCT_LINKS = [
  { label: "AI Calling Agent", href: "/products/ai-calling-agent" },
  { label: "WhatsApp Automation", href: "/products/whatsapp-automation" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-4 bg-text text-bg">
      <div className="shell border-t border-white/10 pb-3 pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <Link
              href="/"
              aria-label={`${site.name} — home`}
              className="group inline-flex items-center gap-2.5"
            >
              <LogoMark
                size={18}
                className="text-accent-soft transition-transform duration-700 ease-smooth group-hover:rotate-90"
              />
              <span className="font-display text-[13px] font-semibold uppercase tracking-[0.26em]">
                {site.name}
              </span>
            </Link>
            <p className="mt-5 max-w-[34ch] text-[13.5px] leading-relaxed text-white/50">
              {site.tagline}. Based in {site.city}, {site.region} — working
              remotely with businesses across India and abroad.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-6 inline-flex items-center gap-2 text-[13.5px] text-white/80 transition-colors hover:text-white"
            >
              <Mail size={15} />
              {site.email}
              <ArrowUpRight
                size={13}
                className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              />
            </a>
            <p className="mono mt-4 inline-flex items-center gap-2 text-white/45">
              <span className="pulse-dot" aria-hidden="true" />
              {site.timezone} · remote-first
            </p>
          </div>

          <nav aria-label="Services" className="md:col-span-3">
            <h2 className="label text-white/35">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[13.5px] text-white/60 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Products" className="md:col-span-2">
            <h2 className="label text-white/35">Products</h2>
            <ul className="mt-4 space-y-2.5">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13.5px] text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13.5px] text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="label text-white/35">Connect</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={WA ?? CTA.primary.href}
                  {...(WA ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-2 text-[13.5px] text-white/60 transition-colors hover:text-white"
                >
                  <Whatsapp size={14} />
                  WhatsApp
                </a>
              </li>
              <li>
                <Link
                  href={CTA.primary.href}
                  className="text-[13.5px] text-white/60 transition-colors hover:text-white"
                >
                  {CTA.primary.label}
                </Link>
              </li>
              {site.socials.map((social) => {
                const IconComponent = SOCIAL_ICONS[social.label] ?? ArrowUpRight;
                return (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[13.5px] text-white/60 transition-colors hover:text-white"
                    >
                      <IconComponent size={14} />
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-white/35">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="mono text-white/35">
            {site.domain} · Built and maintained in-house.
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-3"
      >
        <p className="whitespace-nowrap text-center font-display text-[clamp(56px,17vw,240px)] font-semibold leading-[0.78] tracking-[-0.05em] text-white/[0.05]">
          {site.name.toUpperCase()}
        </p>
      </div>
    </footer>
  );
}
