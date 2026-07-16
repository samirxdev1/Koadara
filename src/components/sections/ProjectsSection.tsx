"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Types & Data                                                              */
/* ─────────────────────────────────────────────────────────────────────────── */

interface ProjectStat {
  label: string;
  value: string;
}

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  stat1: ProjectStat;
  stat2: ProjectStat;
  stat3: ProjectStat;
  accent: string;
  link: string;
}

const PROJECTS: Project[] = [
  {
    title: "GrabPDF",
    subtitle: "Digital Product Store",
    description:
      "A complete digital product platform selling PDF bundles. Built with React frontend, Supabase backend, and Meta Ads integration for conversions.",
    tags: ["React", "Supabase", "Meta Ads", "Digital Products"],
    stat1: { label: "Products Live", value: "12+" },
    stat2: { label: "Tech Stack", value: "React" },
    stat3: { label: "Backend", value: "Supabase" },
    accent: "#5B3FE4",
    link: "grabpdf.in",
  },
  {
    title: "SportZY",
    subtitle: "Sports E-Commerce",
    description:
      "A full-featured sports e-commerce platform with product catalog, cart system, admin panel, and email notifications via Resend.",
    tags: ["React", "Tailwind", "Supabase", "Resend"],
    stat1: { label: "Pages Built", value: "8+" },
    stat2: { label: "Admin Panel", value: "Yes" },
    stat3: { label: "Emails", value: "Resend" },
    accent: "#2563EB",
    link: "github.com",
  },
  {
    title: "samirxdev",
    subtitle: "Developer Portfolio + AI Agent",
    description:
      "Personal developer portfolio with an integrated VAPI AI voice receptionist called Aria that speaks in Hinglish and answers questions.",
    tags: ["Next.js", "VAPI", "AI", "Vercel"],
    stat1: { label: "AI Agent", value: "Aria" },
    stat2: { label: "Language", value: "Hinglish" },
    stat3: { label: "Deployed", value: "Vercel" },
    accent: "#16A34A",
    link: "samirxdev.vercel.app",
  },
  {
    title: "Kodeara",
    subtitle: "Tech Agency Website",
    description:
      "This very website — built with Next.js 14, GSAP animations, Space Grotesk typography, and a cinematic logo reveal experience.",
    tags: ["Next.js", "GSAP", "TypeScript", "Tailwind"],
    stat1: { label: "Animations", value: "GSAP" },
    stat2: { label: "Font", value: "Space Grotesk" },
    stat3: { label: "Status", value: "Live" },
    accent: "#D97706",
    link: "kodeara.in",
  },
];

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Star Icon SVG                                                               */
/* ─────────────────────────────────────────────────────────────────────────── */

function StarIcon({ size = 24, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z"
        fill={color}
      />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Component                                                                   */
/* ─────────────────────────────────────────────────────────────────────────── */

export default function ProjectsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevHover, setPrevHover] = useState(false);
  const [nextHover, setNextHover] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const headerLeftRef = useRef<HTMLDivElement>(null);
  const headerRightRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Scroll to active card helper
  const scrollToCard = (index: number) => {
    const card = cardRefs.current[index];
    if (!card) return;
    card.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      scrollToCard(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < PROJECTS.length - 1) {
      scrollToCard(currentIndex + 1);
    }
  };

  // IntersectionObserver callback to handle active/inactive scale + opacity
  const observerCallback = useCallback((entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      const index = cardRefs.current.indexOf(entry.target as HTMLDivElement);
      if (index === -1) return;

      if (entry.isIntersecting) {
        setCurrentIndex(index);
        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          card.style.opacity = i === index ? "1" : "0.4";
          card.style.transform = i === index ? "scale(1)" : "scale(0.97)";
        });
      }
    });
  }, []);

  useEffect(() => {
    // ── Setup GSAP ScrollTrigger for vertical entry reveals ──
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      if (headerLeftRef.current) {
        gsap.fromTo(
          headerLeftRef.current,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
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
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerRightRef.current,
              start: "top 80%",
            },
          }
        );
      }

      if (scrollContainerRef.current) {
        gsap.fromTo(
          scrollContainerRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: scrollContainerRef.current,
              start: "top 75%",
            },
          }
        );
      }
    });

    mm.add("(max-width: 767px)", () => {
      if (headerLeftRef.current) {
        gsap.fromTo(
          headerLeftRef.current,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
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
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            scrollTrigger: {
              trigger: headerRightRef.current,
              start: "top 90%",
            },
          }
        );
      }

      if (scrollContainerRef.current) {
        gsap.fromTo(
          scrollContainerRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            scrollTrigger: {
              trigger: scrollContainerRef.current,
              start: "top 85%",
            },
          }
        );
      }
    });

    // ── Setup IntersectionObserver with Root ──
    const timer = setTimeout(() => {
      if (!scrollContainerRef.current) return;

      const observer = new IntersectionObserver(observerCallback, {
        root: scrollContainerRef.current,
        threshold: 0.5,
        rootMargin: "0px",
      });

      cardRefs.current.forEach((card) => {
        if (card) observer.observe(card);
      });

      observerRef.current = observer;
    }, 100);

    return () => {
      clearTimeout(timer);
      observerRef.current?.disconnect();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [observerCallback]);

  return (
    <section
      id="work"
      ref={sectionRef}
      style={{
        background: "#F5F4EF",
        paddingTop: 40,
        paddingBottom: 120,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        .portfolio-scroll-inner {
          display: flex;
          gap: 20px;
          padding: 0 calc((100vw - 860px) / 2);
          width: max-content;
          align-items: stretch;
        }
        @media (max-width: 1024px) {
          .portfolio-scroll-inner {
            padding: 0 7.5vw;
          }
        }
        .portfolio-card-mobile {
          width: 860px;
          height: 460px;
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 1024px) {
          .portfolio-card-mobile {
            width: 85vw;
            height: auto;
            grid-template-columns: 1fr;
            grid-template-rows: 200px auto;
          }
          .portfolio-visual-mobile {
            border-right: none !important;
            border-bottom: 1px solid #E0DED6;
          }
          .portfolio-content-mobile {
            padding: 20px !important;
          }
          .portfolio-nav-mobile {
            display: flex !important;
          }
          .portfolio-nav-desktop {
            display: none !important;
          }
          .portfolio-counter-strip {
            margin-bottom: 16px !important;
          }
        }
        @media (min-width: 1025px) {
          .portfolio-nav-mobile {
            display: none !important;
          }
          .portfolio-nav-desktop {
            display: flex !important;
          }
        }
      `}</style>
      {/* ── Dot Grid Background ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── Large Purple Orb Background ── */}
      <div
        style={{
          position: "absolute",
          bottom: -100,
          left: -100,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "#0d0f12",
          opacity: 0.03,
          filter: "blur(120px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── Section Header ── */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 80,
          maxWidth: 1100,
          margin: "0 auto 64px",
          padding: "0 24px",
          flexWrap: "wrap",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div ref={headerLeftRef}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              border: "1px solid #E0DED6",
              background: "transparent",
              borderRadius: 999,
              padding: "5px 14px",
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 11,
              fontWeight: 500,
              color: "#A8A8A0",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Our Work
          </div>
          <h2
            style={{
              fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(36px, 5vw, 64px)",
              color: "#0d0f12",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              margin: "14px 0 0",
            }}
          >
            Projects We&apos;re
            <br />
            Proud Of.
          </h2>
        </div>

        <div ref={headerRightRef} style={{ maxWidth: 360 }}>
          <p
            style={{
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 16,
              color: "#6B6A65",
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            Real projects. Real results. Every project we take on gets our full
            attention — from first line of code to final launch.
          </p>
        </div>
      </div>

      {/* ── Project Counter Strip ── */}
      <div
        className="portfolio-counter-strip"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: 1100,
          margin: "0 auto 40px",
          padding: "0 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-body), Inter, sans-serif",
            fontSize: 13,
            color: "#A8A8A0",
          }}
        >
          Showing project{" "}
          <span
            id="current-project"
            style={{ color: "#0d0f12", fontWeight: 600 }}
          >
            {String(currentIndex + 1).padStart(2, "0")}
          </span>{" "}
          of{" "}
          <span>{String(PROJECTS.length).padStart(2, "0")}</span>
        </div>

        {/* Navigation Buttons — Desktop only (hidden on mobile via CSS) */}
        <div className="portfolio-nav-desktop" style={{ gap: 8 }}>
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            onMouseEnter={() => setPrevHover(true)}
            onMouseLeave={() => setPrevHover(false)}
            style={{
              width: 40,
              height: 40,
              background: prevHover ? "#0d0f12" : "rgba(0,0,0,0.04)",
              border: prevHover ? "1px solid #0d0f12" : "1px solid #E0DED6",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: currentIndex === 0 ? "not-allowed" : "pointer",
              opacity: currentIndex === 0 ? 0.3 : 1,
              transition: "all 0.2s ease",
            }}
            aria-label="Previous project"
          >
            <ChevronLeft
              size={16}
              color={prevHover ? "#FFFFFF" : "#6B6A65"}
            />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === PROJECTS.length - 1}
            onMouseEnter={() => setNextHover(true)}
            onMouseLeave={() => setNextHover(false)}
            style={{
              width: 40,
              height: 40,
              background: nextHover ? "#0d0f12" : "rgba(0,0,0,0.04)",
              border: nextHover ? "1px solid #0d0f12" : "1px solid #E0DED6",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: currentIndex === PROJECTS.length - 1 ? "not-allowed" : "pointer",
              opacity: currentIndex === PROJECTS.length - 1 ? 0.3 : 1,
              transition: "all 0.2s ease",
            }}
            aria-label="Next project"
          >
            <ChevronRight
              size={16}
              color={nextHover ? "#FFFFFF" : "#6B6A65"}
            />
          </button>
        </div>
      </div>

      {/* ── Mobile Nav Buttons — floated above carousel ── */}
      <div
        className="portfolio-nav-mobile"
        style={{
          position: "relative",
          zIndex: 10,
          justifyContent: "flex-end",
          gap: 10,
          maxWidth: "85vw",
          margin: "0 auto 16px",
          padding: "0 4px",
        }}
      >
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          style={{
            width: 44,
            height: 44,
            background: "#FFFFFF",
            border: "1px solid #E0DED6",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: currentIndex === 0 ? "not-allowed" : "pointer",
            opacity: currentIndex === 0 ? 0.3 : 1,
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            transition: "all 0.2s ease",
          }}
          aria-label="Previous project"
        >
          <ChevronLeft size={18} color="#0d0f12" />
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex === PROJECTS.length - 1}
          style={{
            width: 44,
            height: 44,
            background: currentIndex === PROJECTS.length - 1 ? "#FFFFFF" : "#0d0f12",
            border: currentIndex === PROJECTS.length - 1 ? "1px solid #E0DED6" : "1px solid #0d0f12",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: currentIndex === PROJECTS.length - 1 ? "not-allowed" : "pointer",
            opacity: currentIndex === PROJECTS.length - 1 ? 0.3 : 1,
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            transition: "all 0.2s ease",
          }}
          aria-label="Next project"
        >
          <ChevronRight size={18} color={currentIndex === PROJECTS.length - 1 ? "#6B6A65" : "#FFFFFF"} />
        </button>
      </div>

      {/* ── Horizontal Scroll Container with exact inline styles ── */}
      <div
        ref={scrollContainerRef}
        className="portfolio-scroll-container"
        style={{
          display: "flex",
          overflowX: "auto",
          overflowY: "hidden",
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none" as const,
          msOverflowStyle: "none" as const,
          paddingBottom: "8px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          className="portfolio-scroll-inner"
        >
          {PROJECTS.map((proj, i) => (
            <div
              key={proj.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="portfolio-card-mobile group"
              style={{
                flexShrink: 0,
                scrollSnapAlign: "center",
                background: "#FFFFFF",
                border: "1px solid #E0DED6",
                borderRadius: 24,
                overflow: "hidden",
                opacity: i === 0 ? 1 : 0.4,
                transform: i === 0 ? "scale(1)" : "scale(0.97)",
                transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease",
              }}
              onMouseEnter={(e) => {
                if (currentIndex === i) {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 40px rgba(0,0,0,0.12)";
                  (e.currentTarget as HTMLDivElement).style.transform = "scale(1.02) translateY(-4px)";
                }
              }}
              onMouseLeave={(e) => {
                if (currentIndex === i) {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLDivElement).style.transform = "scale(1) translateY(0)";
                }
              }}
            >
              {/* Left: Visual Panel */}
              <div
                className="portfolio-visual-mobile"
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#F5F4EF",
                  borderRight: "1px solid #E0DED6",
                  overflow: "hidden",
                  height: "100%",
                }}
              >
                {/* Big number bg */}
                <div
                  style={{
                    position: "absolute",
                    bottom: -20,
                    left: -10,
                    fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                    fontSize: 160,
                    fontWeight: 900,
                    color: "rgba(0,0,0,0.04)",
                    lineHeight: 1,
                    letterSpacing: "-0.05em",
                    pointerEvents: "none",
                    userSelect: "none",
                    transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className="group-hover:translate-x-4 group-hover:-translate-y-4"
                >
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Browser window */}
                <div
                  style={{
                    position: "relative",
                    width: 260,
                    background: "#FFFFFF",
                    border: "1px solid #E0DED6",
                    borderRadius: 12,
                    overflow: "hidden",
                    zIndex: 1,
                    transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease",
                  }}
                  className="group-hover:scale-[1.05] group-hover:-translate-y-2 group-hover:shadow-[0_16px_32px_rgba(0,0,0,0.1)]"
                >
                  {/* Chrome bar */}
                  <div
                    style={{
                      height: 32,
                      background: "#F5F4EF",
                      borderBottom: "1px solid #E0DED6",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "0 12px",
                    }}
                  >
                    {/* 3 dots */}
                    {["#FF5F57", "#FEBC2E", "#28C840"].map((c, di) => (
                      <span
                        key={di}
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: c,
                          flexShrink: 0,
                        }}
                      />
                    ))}
                    {/* URL bar */}
                    <div
                      style={{
                        flex: 1,
                        marginLeft: 8,
                        height: 18,
                        background: "rgba(0,0,0,0.04)",
                        borderRadius: 4,
                        display: "flex",
                        alignItems: "center",
                        padding: "0 8px",
                        fontFamily: "Inter, sans-serif",
                        fontSize: 9,
                        color: "#A8A8A0",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {proj.link}
                    </div>
                  </div>

                  {/* Browser content */}
                  <div
                    style={{
                      height: 180,
                      background: "#EEEEE8",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    <StarIcon size={24} color={proj.accent} />
                    <span
                      style={{
                        fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#0d0f12",
                      }}
                    >
                      {proj.title}
                    </span>
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: 11,
                        color: "#6B6A65",
                      }}
                    >
                      {proj.subtitle}
                    </span>
                  </div>
                </div>

                {/* Accent glow */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    height: 100,
                    background: `linear-gradient(to top, ${proj.accent}15, transparent)`,
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* Right: Content Panel */}
              <div
                className="portfolio-content-mobile"
                style={{
                  padding: "40px 36px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  overflow: "hidden",
                }}
              >
                {/* Top */}
                <div>
                  <div
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 11,
                      fontWeight: 500,
                      color: "#A8A8A0",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")} · {proj.subtitle}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                      fontSize: 32,
                      fontWeight: 800,
                      color: "#0d0f12",
                      lineHeight: 1.1,
                      letterSpacing: "-0.02em",
                      margin: "10px 0 0",
                    }}
                  >
                    {proj.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 14,
                      color: "#6B6A65",
                      lineHeight: 1.65,
                      margin: "16px 0 0",
                    }}
                  >
                    {proj.description}
                  </p>
                </div>

                {/* Stats */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 8,
                    marginTop: 28,
                  }}
                >
                  {[proj.stat1, proj.stat2, proj.stat3].map((stat, si) => (
                    <div
                      key={si}
                      style={{
                        background: "#F5F4EF",
                        border: "1px solid #E0DED6",
                        borderRadius: 10,
                        padding: "12px 14px",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                          fontSize: 16,
                          fontWeight: 700,
                          color: "#0d0f12",
                        }}
                      >
                        {stat.value}
                      </div>
                      <div
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: 11,
                          color: "#A8A8A0",
                          marginTop: 2,
                        }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tags + Link */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 6,
                      marginTop: 20,
                    }}
                  >
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          background: "#F5F4EF",
                          border: "1px solid #E0DED6",
                          borderRadius: 999,
                          padding: "5px 12px",
                          fontFamily: "Inter, sans-serif",
                          fontSize: 11,
                          color: "#6B6A65",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* View Project Link with Hover Transition */}
                  <a
                    href={`https://${proj.link}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      marginTop: 24,
                      fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                      fontSize: 13,
                      fontWeight: 600,
                      color: proj.accent,
                      textDecoration: "none",
                      transition: "opacity 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.opacity = "0.7";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
                    }}
                  >
                    View Project
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom Strip ── */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          maxWidth: 1100,
          margin: "64px auto 0",
          padding: "0 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <a
          href="https://github.com/Samir720"
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-github-link"
        >
          <svg
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="currentColor"
            aria-hidden="true"
            style={{ marginRight: 8 }}
          >
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
          </svg>
          All Projects on GitHub →
        </a>
      </div>
    </section>
  );
}
