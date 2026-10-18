"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-200, 0]);

  return (
    <footer
      ref={containerRef}
      style={{
        background: "#0d0f12",
        position: "relative",
        overflow: "hidden",
      }}
      className="clip-path-footer min-h-[500px] flex flex-col justify-end"
    >
      <motion.div 
        style={{ 
          y,
          padding: "100px 24px 40px",
          maxWidth: 1100, 
          margin: "0 auto", 
          position: "relative", 
          zIndex: 1,
          width: "100%"
        }}
      >
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.04 } },
          }}
          style={{
            fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(48px, 8vw, 120px)",
            color: "#FFFFFF",
            lineHeight: 1,
            letterSpacing: "-0.04em",
            margin: "0 0 64px 0",
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          {"Let's connect.".split("").map((char, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40, rotateX: -20 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  rotateX: 0,
                  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
                },
              }}
              style={{ 
                display: "inline-block", 
                whiteSpace: char === " " ? "pre" : "normal",
                willChange: "transform, opacity"
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 80 }}>
          <div>
            <div style={{ fontFamily: "var(--font-body), Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>
              Socials
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Magnetic intensity={0.1}>
                <a
                  href="https://x.com/kodeara_in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link w-fit group"
                  aria-label="Kodeara on Twitter / X"
                >
                  <span className="relative overflow-hidden inline-flex">
                    <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">Twitter (X)</span>
                    <span className="absolute top-full left-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full text-white">Twitter (X)</span>
                  </span>
                  <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </Magnetic>
              <Magnetic intensity={0.1}>
                <a
                  href="https://github.com/kodeara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link w-fit group"
                  aria-label="Kodeara on GitHub"
                >
                  <span className="relative overflow-hidden inline-flex">
                    <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">GitHub</span>
                    <span className="absolute top-full left-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full text-white">GitHub</span>
                  </span>
                  <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </Magnetic>
              <Magnetic intensity={0.1}>
                <a
                  href="https://www.instagram.com/kodeara/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link w-fit group"
                  aria-label="Kodeara on Instagram"
                >
                  <span className="relative overflow-hidden inline-flex">
                    <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">Instagram</span>
                    <span className="absolute top-full left-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full text-white">Instagram</span>
                  </span>
                  <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </Magnetic>
              <Magnetic intensity={0.1}>
                <div
                  className="footer-link w-fit group cursor-default opacity-50 select-none inline-flex items-center gap-2"
                  title="LinkedIn (Coming Soon)"
                >
                  <span className="relative overflow-hidden inline-flex">
                    <span>LinkedIn</span>
                  </span>
                  <span className="text-[10px] tracking-wider uppercase px-1.5 py-0.5 rounded bg-white/10 text-white/60 font-medium">
                    Coming Soon
                  </span>
                </div>
              </Magnetic>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-body), Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>
              Company
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Link href="#work" className="footer-link group w-fit">
                <span className="relative overflow-hidden inline-flex">
                  <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">Work</span>
                  <span className="absolute top-full left-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full text-white">Work</span>
                </span>
              </Link>
              <Link href="#about" className="footer-link group w-fit">
                <span className="relative overflow-hidden inline-flex">
                  <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">About Us</span>
                  <span className="absolute top-full left-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full text-white">About Us</span>
                </span>
              </Link>
              <Link href="#services" className="footer-link group w-fit">
                <span className="relative overflow-hidden inline-flex">
                  <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">Services</span>
                  <span className="absolute top-full left-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full text-white">Services</span>
                </span>
              </Link>
              <Link href="#contact" className="footer-link group w-fit">
                <span className="relative overflow-hidden inline-flex">
                  <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">Contact</span>
                  <span className="absolute top-full left-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full text-white">Contact</span>
                </span>
              </Link>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-body), Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>
              Say Hello
            </div>
            <a href="mailto:hello@kodeara.in" className="footer-link group w-fit" style={{ display: "inline-block" }}>
              <span className="relative overflow-hidden inline-flex">
                <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">hello@kodeara.in</span>
                <span className="absolute top-full left-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full text-white">hello@kodeara.in</span>
              </span>
            </a>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: 32,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                fontSize: 16,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "0.1em"
              }}
            >
              KODEARA
            </span>
          </div>
          <div
            style={{
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 13,
              color: "rgba(255,255,255,0.3)",
            }}
          >
            © {new Date().getFullYear()} Kodeara. All rights reserved.
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
