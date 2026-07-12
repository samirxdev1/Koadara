"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Services", href: "/services" },
  { name: "Work", href: "/work" },
  { name: "Team", href: "/team" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navContainerRef = useRef<HTMLDivElement>(null);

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
      { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
    );

    // 2. Inner items stagger
    tl.fromTo(
      ".nav-item",
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.07, ease: "power2.out" },
      "-=0.3"
    );
  }, { scope: navContainerRef });

  return (
    <div ref={navContainerRef} className="fixed top-[32px] left-0 right-0 z-50 flex justify-center px-4 w-full opacity-0">
      <nav
        className={cn(
          "flex items-center w-full transition-all duration-400 overflow-hidden",
          "bg-[#0d0f12] backdrop-blur-[16px] border border-[rgba(255,255,255,0.08)] rounded-full",
          "px-5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
          scrolled 
            ? "max-w-[680px] border-[rgba(255,255,255,0.12)] shadow-[0_12px_40px_rgba(0,0,0,0.6)]" 
            : "max-w-[780px]"
        )}
        style={{ transitionTimingFunction: "cubic-bezier(0.4,0,0.2,1)" }}
      >
        {/* 1. Logo Icon */}
        <Link href="/" className="nav-item flex items-center justify-center group shrink-0">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white transition-transform duration-300 ease-out group-hover:rotate-90"
          >
            <path
              d="M12 2L12.5 9.5L20 10L12.5 10.5L12 18L11.5 10.5L4 10L11.5 9.5L12 2Z"
              fill="currentColor"
            />
          </svg>
        </Link>

        {/* 2. Divider Line */}
        <div className="nav-item w-[1px] h-[18px] bg-white/20 mx-3 shrink-0 hidden md:block" />

        {/* 3. Brand Name Text */}
        <Link href="/" className="nav-item shrink-0">
          <span className="font-heading font-bold text-[15px] tracking-[0.12em] text-white">
            KODEARA
          </span>
        </Link>

        {/* Spacer */}
        <div className="flex-grow" />

        {/* 4. Nav Links (Desktop) */}
        <div className="hidden md:flex items-center gap-[28px] mr-7">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "nav-item relative font-body text-[13px] transition-colors duration-250 ease-out group",
                  isActive ? "text-white font-semibold" : "text-white/55 font-medium hover:text-white"
                )}
              >
                {link.name}
                
                {/* Active Dot indicator */}
                {isActive && (
                  <span className="absolute -bottom-[8px] left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full" />
                )}

                {/* Hover underline */}
                <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-white scale-x-0 origin-left transition-transform duration-250 ease-out group-hover:scale-x-100" />
              </Link>
            );
          })}
        </div>

        {/* 5. CTA Button (Desktop) */}
        <button className="nav-item hidden md:flex items-center gap-1.5 bg-white text-[#15171c] rounded-full px-[18px] py-2 font-heading text-[13px] font-semibold transition-all duration-250 ease-out hover:bg-white/90 hover:scale-[1.03] group shrink-0">
          Let&apos;s Build
          <ArrowRight className="w-[14px] h-[14px] transition-transform duration-250 ease-out group-hover:translate-x-1" />
        </button>

        {/* Hamburger (Mobile) */}
        <button className="md:hidden nav-item text-white ml-auto flex items-center justify-center p-1 shrink-0">
          <Menu className="w-5 h-5" />
        </button>
      </nav>
    </div>
  );
}
