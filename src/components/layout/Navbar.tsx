"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/ui/Logo";

const NAV_LINKS = [
  { name: "Work", href: "/#work", sectionId: "work" },
  { name: "Capabilities", href: "/#capabilities", sectionId: "capabilities" },
  {
    name: "AI Calling Agent",
    href: "/ai-calling-agent",
    sectionId: null,
    badge: "Product",
  },
  { name: "Studio", href: "/#studio", sectionId: "studio" },
  { name: "Team", href: "/team", sectionId: null },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 88;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Deep links (e.g. landing on /#work) get a soft landing once mounted.
  useEffect(() => {
    if (pathname !== "/" || !window.location.hash) return;
    const id = window.location.hash.replace("#", "");
    const t = setTimeout(() => scrollToId(id), 320);
    return () => clearTimeout(t);
  }, [pathname]);

  const goToSection = useCallback(
    (id: string) => {
      if (pathname === "/") {
        scrollToId(id);
      } else {
        router.push(`/#${id}`);
      }
    },
    [pathname, router]
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-smooth",
          scrolled
            ? "border-b border-line bg-paper/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-6 md:h-[76px]">
          {/* Lockup */}
          <Link
            href="/"
            aria-label="Kodeara — home"
            className="group flex items-center gap-3"
          >
            <LogoMark
              size={20}
              className="transition-transform duration-700 ease-smooth group-hover:rotate-90"
            />
            <span className="h-4 w-px bg-line-strong" aria-hidden="true" />
            <span className="text-[12.5px] font-semibold uppercase leading-none tracking-[0.32em]">
              Kodeara
            </span>
            <span className="mono-meta hidden text-[10px] lg:inline">
              AI product studio
            </span>
          </Link>

          {/* Desktop links */}
          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return link.sectionId ? (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => goToSection(link.sectionId!)}
                  className="nav-link text-left"
                  data-active={active}
                >
                  {link.name}
                </button>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  data-active={pathname === link.href}
                  className="nav-link inline-flex items-center gap-2"
                >
                  {link.name}
                  {link.badge ? (
                    <span className="rounded-full border border-line-strong px-1.5 py-[1px] font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                      {link.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <span className="mono-meta hidden items-center gap-2 text-[10.5px] xl:flex">
              <span className="pulse-dot" aria-hidden="true" />
              Available · Q4
            </span>
            <Link href="/ai-calling-agent#demo" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Book a demo
              <ArrowUpRight size={14} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="-mr-1.5 flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:bg-surface lg:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] flex flex-col bg-paper px-5 pb-8 pt-5 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3"
              >
                <LogoMark size={20} />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.32em]">
                  Kodeara
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-14 flex flex-1 flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 + i * 0.055,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {link.sectionId ? (
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        if (pathname === "/") {
                          setTimeout(() => scrollToId(link.sectionId!), 260);
                        } else {
                          router.push(link.href);
                        }
                      }}
                      className="flex w-full items-baseline justify-between border-b border-line py-4 text-left text-[30px] tracking-[-0.04em]"
                    >
                      {link.name}
                      <span className="mono-meta text-[10px]">
                        0{i + 1}
                      </span>
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between border-b border-line py-4 text-[30px] tracking-[-0.04em]"
                    >
                      {link.name}
                      <span className="mono-meta text-[10px]">
                        0{i + 1}
                      </span>
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.45 }}
              className="space-y-4"
            >
              <Link
                href="/ai-calling-agent#demo"
                onClick={() => setOpen(false)}
                className="btn btn-primary w-full"
              >
                Book a demo
                <ArrowUpRight size={15} />
              </Link>
              <div className="flex items-center justify-between">
                <a href="mailto:hello@kodeara.in" className="mono-meta">
                  hello@kodeara.in
                </a>
                <span className="mono-meta flex items-center gap-2">
                  <span className="pulse-dot" aria-hidden="true" />
                  IST · UTC+5:30
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
