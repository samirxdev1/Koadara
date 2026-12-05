"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CTA, primaryNav, site, whatsappHref } from "@/config/site";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/ui/Logo";
import { ArrowUpRight, ChevronDown, Close, Menu, Whatsapp } from "@/components/icons";

const WA = whatsappHref(
  `Hi ${site.name}, I'd like to talk about a project.`
);

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  const clean = href.split("#")[0];
  if (!clean || clean === "/") return false;
  return pathname === clean || pathname.startsWith(`${clean}/`);
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the sheet on navigation, and never leave the page scroll-locked.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled
            ? "border-b border-border bg-bg/85 backdrop-blur-md"
            : "border-b border-transparent"
        )}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-4 md:h-[76px]">
          <Link
            href="/"
            aria-label={`${site.name} — home`}
            className="group flex items-center gap-2.5"
          >
            <LogoMark
              size={18}
              className="text-accent transition-transform duration-700 ease-smooth group-hover:rotate-90"
            />
            <span className="font-display text-[13px] font-semibold uppercase leading-none tracking-[0.26em]">
              {site.name}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {primaryNav.map((item) =>
              item.children ? (
                <div key={item.label} className="group relative">
                  <button
                    type="button"
                    aria-haspopup="true"
                    className={cn(
                      "nav-link inline-flex items-center gap-1.5",
                      isActive(pathname, item.href) && "text-text"
                    )}
                    data-active={isActive(pathname, item.href)}
                  >
                    {item.label}
                    <ChevronDown
                      size={13}
                      className="text-muted transition-transform duration-300 group-hover:rotate-180"
                    />
                  </button>

                  <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="w-[min(34rem,78vw)] rounded-card border border-border bg-surface p-2 shadow-[0_24px_60px_-30px_rgba(16,18,24,0.4)]">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="group/item flex items-start gap-3 rounded-[10px] p-3 transition-colors hover:bg-soft"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60 transition-colors group-hover/item:bg-accent" />
                          <span>
                            <span className="block text-[13.5px] text-text">
                              {child.label}
                            </span>
                            {child.note ? (
                              <span className="mt-0.5 block text-[12px] leading-relaxed text-muted">
                                {child.note}
                              </span>
                            ) : null}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  data-active={isActive(pathname, item.href)}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={WA ?? CTA.primary.href}
              {...(WA ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="btn btn-ghost btn-sm hidden md:inline-flex"
            >
              <Whatsapp size={15} />
              Chat on WhatsApp
            </a>
            <Link
              href={CTA.primary.href}
              className="btn btn-primary btn-sm hidden sm:inline-flex"
            >
              {CTA.primary.label}
              <ArrowUpRight size={14} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="-mr-1.5 flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:bg-surface lg:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: "easeOut" }}
            className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-bg lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
          <div className="shell flex h-[68px] shrink-0 items-center justify-between">
            <span className="flex items-center gap-2.5">
              <LogoMark size={18} className="text-accent" />
              <span className="font-display text-[13px] font-semibold uppercase tracking-[0.26em]">
                {site.name}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border"
            >
              <Close size={18} />
            </button>
          </div>

          <nav aria-label="Mobile" className="shell flex-1 pb-10 pt-6">
            <ul className="border-t border-border">
              {primaryNav.map((item) => (
                <li key={item.label} className="border-b border-border">
                  {item.children ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
                        <span className="font-display text-[26px] tracking-[-0.03em]">
                          {item.label}
                        </span>
                        <ChevronDown
                          size={20}
                          className="text-muted transition-transform duration-300 group-open:rotate-180"
                        />
                      </summary>
                      <ul className="pb-3">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block py-2.5 text-[14px] text-muted"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      href={item.href}
                      className="block py-4 font-display text-[26px] tracking-[-0.03em]"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3">
              <Link href={CTA.primary.href} className="btn btn-primary w-full">
                {CTA.primary.label}
                <ArrowUpRight size={15} />
              </Link>
              <a
                href={WA ?? CTA.primary.href}
                {...(WA ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="btn btn-ghost w-full"
              >
                <Whatsapp size={16} />
                Chat on WhatsApp
              </a>
              <a
                href={`mailto:${site.email}`}
                className="mono mt-2 text-center text-[12px]"
              >
                {site.email}
              </a>
            </div>
          </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
