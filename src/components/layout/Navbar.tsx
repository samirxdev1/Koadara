"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

// Nav links: sections on homepage use hash anchors; /team is a real page
const NAV_LINKS = [
  { name: "Services", href: "/#services",  sectionId: "services" },
  { name: "Work",     href: "/#work",      sectionId: "work" },
  { name: "Team",     href: "/team",       sectionId: null },
  { name: "About",    href: "/#about",     sectionId: "about" },
  { name: "Contact",  href: "/#contact",   sectionId: "contact" },
];

// Smooth-scroll to a section by ID, accounting for fixed navbar height
function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const navOffset = 80; // approx navbar height + gap
  const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const navContainerRef = useRef<HTMLDivElement>(null);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Handle hash in URL after navigation to homepage (e.g. from /team → /#services)
  useEffect(() => {
    if (pathname === "/" && window.location.hash) {
      const id = window.location.hash.replace("#", "");
      // Small delay to let page render before scrolling
      const timer = setTimeout(() => scrollToSection(id), 300);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once to catch initial state
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP Entrance Animations
  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    // 1. Navbar entrance
    tl.fromTo(
      navContainerRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power4.out" }
    );

    // 2. Inner items stagger
    tl.fromTo(
      ".nav-item",
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "back.out(1.7)" },
      "-=0.4"
    );
  }, { scope: navContainerRef });

  return (
    <>
      <div ref={navContainerRef} className="fixed top-[32px] left-0 right-0 z-50 flex justify-center px-4 w-full opacity-0">
        <nav
          className={cn(
            "flex items-center justify-between w-full transition-all duration-500",
            "bg-[#0d0f12]/90 backdrop-blur-[24px] border border-[rgba(255,255,255,0.12)] rounded-full",
            "px-5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
            scrolled 
              ? "max-w-[720px] border-[rgba(255,255,255,0.2)] shadow-[0_16px_48px_rgba(0,0,0,0.6)]" 
              : "max-w-[800px]"
          )}
          style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
        >
          <div className="flex items-center gap-3">
            {/* 1. Logo Icon */}
            <div className="nav-item shrink-0">
              <Link href="/" className="flex items-center justify-center group">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-90 group-hover:scale-110"
                >
                  <path
                    d="M12 2L12.5 9.5L20 10L12.5 10.5L12 18L11.5 10.5L4 10L11.5 9.5L12 2Z"
                    fill="currentColor"
                  />
                </svg>
              </Link>
            </div>

            {/* 2. Divider Line */}
            <div className="nav-item w-[1px] h-[18px] bg-white/20 hidden md:block" />

            {/* 3. Brand Name Text */}
            <div className="nav-item shrink-0">
              <Link href="/">
                <span className="font-heading font-bold text-[15px] tracking-widest text-white transition-opacity duration-300 hover:opacity-80">
                  KODEARA
                </span>
              </Link>
            </div>
          </div>

          {/* 4. Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-4 lg:gap-[24px]">
            {NAV_LINKS.map((link) => {
              // Active: exact match for real pages, or section-based for homepage anchors
              const isActive = link.sectionId
                ? pathname === "/"
                : pathname === link.href;
              return (
                <div key={link.name} className="nav-item">
                  {link.sectionId ? (
                    // Same-page section: use button for smooth scroll, Link for cross-page
                    <button
                      onClick={() => {
                        if (pathname === "/") {
                          scrollToSection(link.sectionId!);
                        } else {
                          router.push(link.href);
                        }
                      }}
                      className={cn(
                        "relative font-body text-[13px] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group px-2 py-1 whitespace-nowrap bg-transparent border-none cursor-pointer",
                        isActive ? "text-white font-semibold" : "text-white/60 font-medium hover:text-white"
                      )}
                    >
                      {link.name}
                      {/* Hover underline */}
                      <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-white scale-x-0 origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className={cn(
                        "relative font-body text-[13px] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group px-2 py-1 whitespace-nowrap",
                        isActive ? "text-white font-semibold" : "text-white/60 font-medium hover:text-white"
                      )}
                    >
                      {link.name}
                      {/* Active Dot indicator */}
                      {isActive && (
                        <span className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full" />
                      )}
                      {/* Hover underline */}
                      <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-white scale-x-0 origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* 5. CTA Button (Desktop) — scrolls to #contact */}
          <div className="nav-item hidden md:flex items-center shrink-0">
            <button
              onClick={() => {
                if (pathname === "/") {
                  scrollToSection("contact");
                } else {
                  router.push("/#contact");
                }
              }}
              className="flex items-center justify-center gap-1.5 bg-white text-[#15171c] rounded-full px-[18px] py-[9px] font-heading text-[13px] font-semibold transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F5F4EF] group whitespace-nowrap"
            >
              Let&apos;s Build
              <ArrowRight className="w-[14px] h-[14px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </button>
          </div>

          {/* Hamburger (Mobile) */}
          <button 
            onClick={() => setMenuOpen(true)}
            className="md:hidden nav-item text-white ml-auto flex items-center justify-center p-1 shrink-0 transition-transform active:scale-95"
          >
            <Menu className="w-5 h-5" />
          </button>
        </nav>
      </div>

      {/* Full-screen Mobile Menu — rendered at root level, outside the navbar pill */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 200,
              backgroundColor: "#0d0f12",
              display: "flex",
              flexDirection: "column",
              padding: "32px 24px",
            }}
          >
            {/* Header inside menu */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Link href="/" onClick={() => setMenuOpen(false)} style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L12.5 9.5L20 10L12.5 10.5L12 18L11.5 10.5L4 10L11.5 9.5L12 2Z" fill="white" />
                </svg>
                <span style={{
                  fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  letterSpacing: "0.18em",
                  color: "white",
                }}>
                  KODEARA
                </span>
              </Link>
              
              <button 
                onClick={() => setMenuOpen(false)}
                style={{
                  color: "white",
                  padding: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <X style={{ width: 20, height: 20 }} />
              </button>
            </div>

            {/* Nav Links */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 24, marginTop: 48 }}>
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4, ease: "easeOut" }}
                >
                  {link.sectionId ? (
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        if (pathname === "/") {
                          setTimeout(() => scrollToSection(link.sectionId!), 350);
                        } else {
                          router.push(link.href);
                        }
                      }}
                      style={{
                        fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                        fontWeight: 800,
                        fontSize: "clamp(30px, 9vw, 48px)",
                        color: "rgba(255,255,255,0.45)",
                        textDecoration: "none",
                        display: "block",
                        letterSpacing: "-0.02em",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        textAlign: "left",
                      }}
                    >
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                        fontWeight: 800,
                        fontSize: "clamp(30px, 9vw, 48px)",
                        color: pathname === link.href ? "white" : "rgba(255,255,255,0.45)",
                        textDecoration: "none",
                        display: "block",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {link.name}
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + NAV_LINKS.length * 0.07, duration: 0.4 }}
              style={{ marginBottom: 16 }}
            >
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "flex",
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: "white",
                  color: "#0d0f12",
                  borderRadius: 999,
                  padding: "16px 24px",
                  fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  textDecoration: "none",
                  boxSizing: "border-box",
                }}
              >
                Let&apos;s Build
                <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

