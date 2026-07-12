"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0d0f12",
        padding: "100px 24px 40px",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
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
              <a href="#" className="footer-link">Twitter <ArrowUpRight size={12} /></a>
              <a href="#" className="footer-link">Instagram <ArrowUpRight size={12} /></a>
              <a href="#" className="footer-link">LinkedIn <ArrowUpRight size={12} /></a>
              <a href="https://github.com/Samir720" className="footer-link">GitHub <ArrowUpRight size={12} /></a>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-body), Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>
              Company
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Link href="#work" className="footer-link">Work</Link>
              <Link href="#about" className="footer-link">About Us</Link>
              <Link href="#services" className="footer-link">Services</Link>
              <Link href="#contact" className="footer-link">Contact</Link>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-body), Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>
              Say Hello
            </div>
            <a href="mailto:hello@kodeara.in" className="footer-link" style={{ display: "inline-block" }}>hello@kodeara.in</a>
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
              }}
            >
              Kodeara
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
      </div>
    </footer>
  );
}
