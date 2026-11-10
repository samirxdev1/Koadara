import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "AI Calling Agent", href: "/ai-calling-agent" },
      { label: "Live demo", href: "/ai-calling-agent#demo" },
      { label: "Pricing", href: "/ai-calling-agent#pricing" },
      { label: "Capabilities", href: "/#capabilities" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Selected work", href: "/#work" },
      { label: "How we work", href: "/#studio" },
      { label: "Team", href: "/team" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "X / Twitter", href: "https://x.com/kodeara_in", external: true },
      { label: "GitHub", href: "https://github.com/kodeara", external: true },
      {
        label: "Instagram",
        href: "https://www.instagram.com/kodeara/",
        external: true,
      },
      { label: "hello@kodeara.in", href: "mailto:hello@kodeara.in" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="shell relative z-10 pb-6 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <LogoMark
                size={22}
                className="text-paper transition-transform duration-700 ease-smooth group-hover:rotate-90"
              />
              <span className="text-[13px] font-semibold uppercase tracking-[0.32em]">
                Kodeara
              </span>
            </Link>
            <p className="mt-5 max-w-[30ch] text-[13px] leading-relaxed text-white/40">
              An AI product studio. We build the agents and software that run
              the business behind the website.
            </p>
            <a
              href="mailto:hello@kodeara.in"
              className="group mt-6 inline-flex items-center gap-2 text-[13px] text-white/75 transition-colors hover:text-white"
            >
              hello@kodeara.in
              <ArrowUpRight
                size={13}
                className="transition-transform duration-500 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
              </span>
              Accepting projects · Q4 2026
            </div>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/30">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-[13px] text-white/50 transition-colors hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight
                          size={11}
                          className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[13px] text-white/50 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Kodeara · All rights reserved</span>
          <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Vadodara, India</span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <a href="#top" className="transition-colors hover:text-white/70">
              Back to top ↑
            </a>
          </span>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none px-4 pb-2 md:px-6"
      >
        <p className="whitespace-nowrap text-center text-[clamp(64px,17.5vw,250px)] font-medium leading-[0.78] tracking-[-0.06em] text-white/[0.055]">
          KODEARA
        </p>
      </div>
    </footer>
  );
}
