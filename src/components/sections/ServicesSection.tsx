"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Globe,
  Code2,
  Package,
  Sparkles,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Types                                                                       */
/* ─────────────────────────────────────────────────────────────────────────── */



/* ─────────────────────────────────────────────────────────────────────────── */
/*  Dot Grid SVG (Card 2 decoration)                                            */
/* ─────────────────────────────────────────────────────────────────────────── */

function DotGrid() {
  const dots: { cx: number; cy: number }[] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      dots.push({ cx: col * 14 + 4, cy: row * 14 + 4 });
    }
  }
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      style={{ position: "absolute", top: 24, right: 24, opacity: 0.8 }}
      aria-hidden="true"
    >
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r="2" fill="#DBEAFE" />
      ))}
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Shared tag styles                                                           */
/* ─────────────────────────────────────────────────────────────────────────── */

function TagPill({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <span
      style={{
        background: dark ? "rgba(255,255,255,0.08)" : "#F5F4EF",
        border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "#E0DED6"}`,
        borderRadius: 999,
        padding: "4px 10px",
        fontFamily: "var(--font-body), Inter, sans-serif",
        fontSize: 11,
        color: dark ? "rgba(255,255,255,0.5)" : "#6B6A65",
        whiteSpace: "nowrap" as const,
      }}
    >
      {label}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Icon Box                                                                    */
/* ─────────────────────────────────────────────────────────────────────────── */

function IconBox({
  bg,
  children,
}: {
  bg: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        width: 44,
        height: 44,
        background: bg,
        borderRadius: 12,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Component                                                                   */
/* ─────────────────────────────────────────────────────────────────────────── */

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerLeftRef = useRef<HTMLDivElement>(null);
  const headerRightRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bar1Ref = useRef<HTMLDivElement>(null);
  const bar2Ref = useRef<HTMLDivElement>(null);
  const bar3Ref = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.registerPlugin(ScrollTrigger);

    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      /* ── Section header slide-in ── */
      if (headerLeftRef.current) {
        gsap.fromTo(
          headerLeftRef.current,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerLeftRef.current,
              start: "top 80%",
            },
          }
        );
      }
      if (headerRightRef.current) {
        gsap.fromTo(
          headerRightRef.current,
          { opacity: 0, x: 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerRightRef.current,
              start: "top 80%",
            },
          }
        );
      }

      /* ── Card scroll reveal (staggered group) ── */
      const validCards = cardRefs.current.filter(Boolean);
      if (validCards.length) {
        gsap.fromTo(
          validCards,
          { opacity: 0, y: 50, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".services-grid",
              start: "top 75%",
            },
          }
        );
      }

      /* ── Consulting progress bars animate on scroll ── */
      const barEls = [bar1Ref.current, bar2Ref.current, bar3Ref.current];
      const barWidths = ["85%", "60%", "40%"];
      barEls.forEach((bar, i) => {
        if (!bar) return;
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: barWidths[i],
            duration: 1,
            ease: "power2.out",
            delay: i * 0.2,
            scrollTrigger: {
              trigger: ".services-grid",
              start: "top 70%",
            },
          }
        );
      });

      /* ── CTA strip reveal ── */
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ctaRef.current,
              start: "top 85%",
            },
          }
        );
      }
    });

    mm.add("(max-width: 767px)", () => {
      /* ── Section header simple fade ── */
      if (headerLeftRef.current) {
        gsap.fromTo(
          headerLeftRef.current,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            scrollTrigger: {
              trigger: headerLeftRef.current,
              start: "top 90%",
            },
          }
        );
      }
      if (headerRightRef.current) {
        gsap.fromTo(
          headerRightRef.current,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            scrollTrigger: {
              trigger: headerRightRef.current,
              start: "top 90%",
            },
          }
        );
      }

      /* ── Card individual reveal (stacked) ── */
      const validCards = cardRefs.current.filter(Boolean);
      validCards.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
            },
          }
        );
      });

      /* ── Consulting progress bars (simple fade, no width anim) ── */
      const barEls = [bar1Ref.current, bar2Ref.current, bar3Ref.current];
      const barWidths = ["85%", "60%", "40%"];
      barEls.forEach((bar, i) => {
        if (!bar) return;
        gsap.set(bar, { width: barWidths[i] });
      });

      /* ── CTA strip reveal ── */
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            scrollTrigger: {
              trigger: ctaRef.current,
              start: "top 90%",
            },
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  /* ─────────────────────────────────────────────────────────────────────── */
  /*  Render                                                                  */
  /* ─────────────────────────────────────────────────────────────────────── */

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        background: "#F5F4EF",
        padding: "40px 24px 120px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @media (max-width: 1024px) {
          .services-grid {
            display: flex !important;
            flex-direction: column;
          }
          .service-card {
            grid-column: auto !important;
            grid-row: auto !important;
          }
          .consulting-card-inner {
            flex-direction: column !important;
            gap: 24px !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* Section Header                                                  */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 80,
            marginBottom: 64,
            flexWrap: "wrap",
          }}
        >
          {/* Left */}
          <div ref={headerLeftRef} style={{ flex: "0 0 auto" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                border: "1px solid #E0DED6",
                background: "#EEEEE8",
                borderRadius: 999,
                padding: "5px 14px",
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 11,
                fontWeight: 500,
                color: "#6B6A65",
                letterSpacing: "0.08em",
                textTransform: "uppercase" as const,
              }}
            >
              What We Do
            </div>
            <h2
              style={{
                fontFamily:
                  "var(--font-heading), 'Space Grotesk', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(36px, 5vw, 64px)",
                color: "#0d0f12",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                margin: "14px 0 0",
              }}
            >
              Services Built
              <br />
              For Results.
            </h2>
          </div>

          {/* Right */}
          <div ref={headerRightRef} style={{ flex: "1 1 280px", maxWidth: 380 }}>
            <p
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 16,
                color: "#6B6A65",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              We don&apos;t just write code. We think about your users, your
              growth, and your goals — then we build exactly what&apos;s needed.
            </p>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* Bento Grid                                                      */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <div
          className="services-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gridTemplateRows: "auto auto",
            gap: 16,
          }}
        >

          {/* ── CARD 1 · Web Development ─────────────────────────────── */}
          <div
            ref={(el) => { cardRefs.current[0] = el; }}
            className="service-card group"
            style={{
              gridColumn: "1 / 6",
              gridRow: "1",
              background: "#FFFFFF",
              border: "1px solid #E0DED6",
              borderRadius: 20,
              padding: 32,
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              opacity: 1,
              transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease, border-color 0.5s ease",
            }}
          >
            {/* Decorative circle */}
            <div
              style={{
                position: "absolute",
                top: -30,
                right: -30,
                width: 120,
                height: 120,
                background: "#EDE9FF",
                borderRadius: "50%",
                opacity: 0.6,
                transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className="group-hover:scale-150 group-hover:translate-x-4 group-hover:-translate-y-4"
            />

            <IconBox bg="#EDE9FF">
              <Globe size={20} color="#5B3FE4" className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
            </IconBox>

            <p
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 11,
                color: "#A8A8A0",
                letterSpacing: "0.08em",
                textTransform: "uppercase" as const,
                margin: "20px 0 0",
                transition: "color 0.3s ease",
              }}
              className="group-hover:text-[#5B3FE4]"
            >
              01 · Web Development
            </p>
            <h3
              style={{
                fontFamily:
                  "var(--font-heading), 'Space Grotesk', sans-serif",
                fontSize: 24,
                fontWeight: 700,
                color: "#0d0f12",
                margin: "8px 0 0",
              }}
            >
              Websites That Convert
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 14,
                color: "#6B6A65",
                lineHeight: 1.6,
                margin: "12px 0 0",
              }}
            >
              Fast, responsive, and beautifully designed websites and web apps
              built with Next.js, React, and Tailwind CSS.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                marginTop: 24,
              }}
            >
              {["Next.js", "React", "Tailwind", "TypeScript"].map((t) => (
                <TagPill key={t} label={t} />
              ))}
            </div>
          </div>

          {/* ── CARD 2 · Software Development ────────────────────────── */}
          <div
            ref={(el) => { cardRefs.current[1] = el; }}
            className="service-card group"
            style={{
              gridColumn: "6 / 10",
              gridRow: "1",
              background: "#FFFFFF",
              border: "1px solid #E0DED6",
              borderRadius: 20,
              padding: 32,
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              opacity: 1,
              transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease, border-color 0.5s ease",
            }}
          >
            <div className="transition-transform duration-700 ease-in-out group-hover:rotate-[15deg]">
              <DotGrid />
            </div>

            <IconBox bg="#EFF6FF">
              <Code2 size={20} color="#2563EB" className="transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
            </IconBox>

            <p
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 11,
                color: "#A8A8A0",
                letterSpacing: "0.08em",
                textTransform: "uppercase" as const,
                margin: "20px 0 0",
                transition: "color 0.3s ease",
              }}
              className="group-hover:text-[#2563EB]"
            >
              02 · Software Dev
            </p>
            <h3
              style={{
                fontFamily:
                  "var(--font-heading), 'Space Grotesk', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#0d0f12",
                margin: "8px 0 0",
              }}
            >
              Custom Software,
              <br />
              Built Right
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 14,
                color: "#6B6A65",
                lineHeight: 1.6,
                margin: "12px 0 0",
              }}
            >
              From internal tools to full products — we build software that
              solves real business problems.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                marginTop: 24,
              }}
            >
              {["Node.js", "Python", "REST APIs", "PostgreSQL"].map((t) => (
                <TagPill key={t} label={t} />
              ))}
            </div>
          </div>

          {/* ── CARD 3 · SaaS Products ─────────────────────────────────── */}
          <div
            ref={(el) => { cardRefs.current[2] = el; }}
            className="service-card group"
            style={{
              gridColumn: "10 / 13",
              gridRow: "1",
              background: "#FFFFFF",
              border: "1px solid #E0DED6",
              borderRadius: 20,
              padding: 32,
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              opacity: 1,
              transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease, border-color 0.5s ease",
            }}
          >
            {/* Amber glow orb */}
            <div
              style={{
                position: "absolute",
                bottom: -40,
                right: -40,
                width: 150,
                height: 150,
                background: "#D97706",
                opacity: 0.12,
                filter: "blur(40px)",
                borderRadius: "50%",
                pointerEvents: "none",
                transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease",
              }}
              className="group-hover:scale-150 group-hover:opacity-30"
            />

            <IconBox bg="rgba(217,119,6,0.15)">
              <Package size={20} color="#F59E0B" className="transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-110" />
            </IconBox>

            <p
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 11,
                color: "#A8A8A0",
                letterSpacing: "0.08em",
                textTransform: "uppercase" as const,
                margin: "20px 0 0",
                transition: "color 0.3s ease",
              }}
              className="group-hover:text-[#F59E0B]"
            >
              03 · SaaS Products
            </p>
            <h3
              style={{
                fontFamily:
                  "var(--font-heading), 'Space Grotesk', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#0d0f12",
                margin: "8px 0 0",
              }}
            >
              Products That Scale
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 14,
                color: "#6B6A65",
                lineHeight: 1.6,
                margin: "12px 0 0",
              }}
            >
              We take real-world problems and turn them into software products
              that people actually pay for.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                marginTop: 24,
              }}
            >
              {["SaaS", "Supabase", "Stripe", "Auth"].map((t) => (
                <TagPill key={t} label={t} />
              ))}
            </div>
          </div>

          {/* ── CARD 4 · AI Solutions ─────────────────────────────────── */}
          <div
            ref={(el) => { cardRefs.current[3] = el; }}
            className="service-card group"
            style={{
              gridColumn: "1 / 5",
              gridRow: "2",
              background: "#FFFFFF",
              border: "1px solid #E0DED6",
              borderRadius: 20,
              padding: 32,
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              opacity: 1,
              transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease, border-color 0.5s ease",
            }}
          >
            {/* Spinning dashed circle */}
            <div
              className="services-spin-circle transition-all duration-700 group-hover:scale-125 group-hover:border-[#4ade80]"
              style={{
                position: "absolute",
                bottom: -20,
                right: -20,
                width: 100,
                height: 100,
                border: "1.5px dashed #BBF7D0",
                borderRadius: "50%",
                opacity: 0.6,
                pointerEvents: "none",
              }}
            />

            <IconBox bg="#F0FDF4">
              <Sparkles size={20} color="#16A34A" className="transition-transform duration-500 group-hover:rotate-180 group-hover:scale-125" />
            </IconBox>

            <p
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 11,
                color: "#A8A8A0",
                letterSpacing: "0.08em",
                textTransform: "uppercase" as const,
                margin: "20px 0 0",
                transition: "color 0.3s ease",
              }}
              className="group-hover:text-[#16A34A]"
            >
              04 · AI Solutions
            </p>
            <h3
              style={{
                fontFamily:
                  "var(--font-heading), 'Space Grotesk', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#0d0f12",
                margin: "8px 0 0",
              }}
            >
              AI That Actually Helps
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 14,
                color: "#6B6A65",
                lineHeight: 1.6,
                margin: "12px 0 0",
              }}
            >
              Integrate AI into your product or workflow — chatbots, automation,
              smart features that save time.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                marginTop: 24,
              }}
            >
              {["OpenAI", "Claude API", "LangChain", "Automation"].map(
                (t) => (
                  <TagPill key={t} label={t} />
                )
              )}
            </div>
          </div>

          {/* ── CARD 5 · Consulting (Wide) ────────────────────────────── */}
          <div
            ref={(el) => { cardRefs.current[4] = el; }}
            className="service-card group consulting-card-inner"
            style={{
              gridColumn: "5 / 13",
              gridRow: "2",
              background: "#FFFFFF",
              border: "1px solid #E0DED6",
              borderRadius: 20,
              padding: 32,
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              display: "flex",
              gap: 48,
              alignItems: "center",
              opacity: 1,
              transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease, border-color 0.5s ease",
            }}
          >
            {/* Left — Text */}
            <div style={{ flex: "0 0 55%", minWidth: 0 }}>
              <IconBox bg="#EDE9FF">
                <MessageSquare size={20} color="#5B3FE4" className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
              </IconBox>

              <p
                style={{
                  fontFamily: "var(--font-body), Inter, sans-serif",
                  fontSize: 11,
                  color: "#A8A8A0",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase" as const,
                  margin: "20px 0 0",
                  transition: "color 0.3s ease",
                }}
                className="group-hover:text-[#5B3FE4]"
              >
                05 · Tech Consulting
              </p>
              <h3
                style={{
                  fontFamily:
                    "var(--font-heading), 'Space Grotesk', sans-serif",
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#0d0f12",
                  margin: "8px 0 0",
                }}
              >
                Strategy Before Code
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body), Inter, sans-serif",
                  fontSize: 14,
                  color: "#6B6A65",
                  lineHeight: 1.6,
                  margin: "12px 0 0",
                }}
              >
                Not sure what to build or where to start? We help you plan the
                right tech stack, product roadmap, and go-to-market approach.
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                  marginTop: 24,
                }}
              >
                {[
                  "Product Strategy",
                  "Tech Stack",
                  "Roadmap",
                  "MVP Planning",
                ].map((t) => (
                  <TagPill key={t} label={t} />
                ))}
              </div>
            </div>

            {/* Right — Progress bars */}
            <div style={{ flex: 1, minWidth: 0, width: "100%" }}>
              {[
                {
                  label: "Planning",
                  pct: "85%",
                  ref: bar1Ref,
                },
                {
                  label: "Development",
                  pct: "60%",
                  ref: bar2Ref,
                },
                {
                  label: "Launch",
                  pct: "40%",
                  ref: bar3Ref,
                },
              ].map(({ label, pct, ref: barRef }, i) => (
                <div
                  key={label}
                  style={{ marginTop: i === 0 ? 0 : 16 }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-body), Inter, sans-serif",
                        fontSize: 12,
                        color: "#6B6A65",
                      }}
                    >
                      {label}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-body), Inter, sans-serif",
                        fontSize: 12,
                        color: "#A8A8A0",
                      }}
                    >
                      {pct}
                    </span>
                  </div>
                  {/* Track */}
                  <div
                    style={{
                      width: "100%",
                      height: 6,
                      background: "#EDE9FF",
                      borderRadius: 999,
                      overflow: "hidden",
                    }}
                  >
                    {/* Fill — starts at 0, GSAP animates to target */}
                    <div
                      ref={barRef}
                      style={{
                        height: "100%",
                        width: "0%",
                        background: "#5B3FE4",
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/* Bottom CTA Strip                                               */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <div
          ref={ctaRef}
          style={{
            marginTop: 64,
            textAlign: "center",
            opacity: 1,
          }}
        >
          <p
            style={{
              fontFamily:
                "var(--font-heading), 'Space Grotesk', sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: "#0d0f12",
              margin: 0,
            }}
          >
            Don&apos;t see exactly what you need?
          </p>
          <p
            style={{
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 15,
              color: "#6B6A65",
              margin: "8px 0 0",
            }}
          >
            Every project is different. Let&apos;s talk about yours.
          </p>

          <button
            className="services-cta-btn"
            style={{
              marginTop: 24,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "#5B3FE4",
              color: "white",
              padding: "14px 32px",
              borderRadius: 999,
              fontFamily:
                "var(--font-heading), 'Space Grotesk', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            Get a Free Consultation
            <span
              className="services-cta-arrow"
              style={{
                display: "inline-flex",
                transition: "transform 0.2s ease",
              }}
            >
              <ArrowRight size={14} />
            </span>
          </button>
        </div>
      </div>

    </section>
  );
}
