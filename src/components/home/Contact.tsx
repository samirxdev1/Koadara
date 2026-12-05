import Link from "next/link";
import type { ComponentType } from "react";
import { CTA, site, whatsappHref } from "@/config/site";
import {
  Clock,
  Github,
  Instagram,
  Linkedin,
  type IconProps,
  Mail,
  MapPin,
  Whatsapp,
  XTwitter,
} from "@/components/icons";
import ContactForm from "@/components/contact/ContactForm";
import { LogoMark } from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";

const SOCIAL_ICONS: Record<string, ComponentType<IconProps>> = {
  "X / Twitter": XTwitter,
  GitHub: Github,
  Instagram: Instagram,
  LinkedIn: Linkedin,
};

export default function Contact() {
  const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about a project.`);

  return (
    <section id="contact" className="section scroll-mt-24 border-t border-border">
      <div className="shell">
        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {/* invitation */}
          <Reveal className="col-span-12 lg:col-span-5">
            <div className="card card-ink card-grain flex h-full flex-col justify-between gap-10 p-6 md:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="label text-white/50">07 / Contact</span>
                  <LogoMark size={16} className="text-accent-soft" />
                </div>
                <h2 className="display-2 mt-8 max-w-[15ch] text-bg">
                  Tell us what you&apos;re building.
                </h2>
                <p className="mt-4 max-w-[38ch] text-[13.5px] leading-relaxed text-white/55">
                  A short brief is enough. We&apos;ll reply with the right
                  questions, a rough scope, and an honest view on whether AI
                  belongs in it.
                </p>
              </div>

              <div className="space-y-px overflow-hidden rounded-[16px] border border-white/10">
                {[
                  {
                    Icon: Mail,
                    label: "Email",
                    value: site.email,
                    href: `mailto:${site.email}`,
                  },
                  {
                    Icon: Clock,
                    label: "Response time",
                    value: "Within one working day",
                  },
                  {
                    Icon: MapPin,
                    label: "Working from",
                    value: `${site.city}, ${site.region} · remote`,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 bg-white/[0.03] px-4 py-3.5"
                  >
                    <span className="flex items-center gap-2.5 text-white/45">
                      <row.Icon size={14} />
                      <span className="label text-white/45">{row.label}</span>
                    </span>
                    {row.href ? (
                      <a
                        href={row.href}
                        className="link-line text-[13px] text-bg"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <span className="text-[13px] text-bg">{row.value}</span>
                    )}
                  </div>
                ))}

                {WA ? (
                  <a
                    href={WA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 bg-white/[0.03] px-4 py-3.5"
                  >
                    <span className="flex items-center gap-2.5 text-white/45">
                      <Whatsapp size={14} />
                      <span className="label text-white/45">WhatsApp</span>
                    </span>
                    <span className="link-line text-[13px] text-bg">Chat now</span>
                  </a>
                ) : null}
              </div>

              <div className="flex items-center gap-3 border-t border-white/10 pt-6">
                <span className="label text-white/40">Elsewhere</span>
                <div className="flex items-center gap-1.5">
                  {site.socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.label] ?? XTwitter;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-white/40 hover:text-bg"
                      >
                        <Icon size={14} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* form */}
          <Reveal className="col-span-12 lg:col-span-7" delay={70}>
            <div className="card h-full p-6 md:p-9">
              <ContactForm />
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6">
          <p className="mono">
            Prefer to talk first?{" "}
            <Link href={CTA.primary.href} className="link-line text-text">
              {CTA.primary.label}
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
