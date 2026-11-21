import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { Instagram, Mail, WhatsApp } from "@/components/ui/icons";
import { NAV_LINKS, SITE, whatsappHref } from "@/constants/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="shell py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="body-sm mt-5 max-w-[34ch] text-muted">
              A small studio in {SITE.location}. We build websites, WhatsApp
              automation and AI calling agents for Indian businesses.
            </p>
            <p className="body-sm mt-3 max-w-[34ch] text-muted">
              {SITE.operatingNote} No walk-in office.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="label">Pages</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="body-sm inline-flex min-h-[40px] items-center text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label">Talk to us</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-sm inline-flex min-h-[40px] items-center gap-2 text-ink transition-colors hover:text-accent"
                >
                  <WhatsApp size={16} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-sm inline-flex min-h-[40px] items-center gap-2 text-ink transition-colors hover:text-accent"
                >
                  <Instagram size={16} />
                  {SITE.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="body-sm inline-flex min-h-[40px] items-center gap-2 text-ink transition-colors hover:text-accent"
                >
                  <Mail size={16} />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kodeara. All rights reserved.</p>
          <p>Made in Godhra, working across India.</p>
        </div>
      </div>
    </footer>
  );
}
