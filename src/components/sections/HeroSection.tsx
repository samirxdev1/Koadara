"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Types                                                                       */
/* ─────────────────────────────────────────────────────────────────────────── */

interface TechTag {
  label: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  floatDuration: number;
  floatDelay: number;
}

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Data                                                                        */
/* ─────────────────────────────────────────────────────────────────────────── */

const TECH_TAGS: TechTag[] = [
  { label: "Next.js",    top: "8%",  left:  "2%",  floatDuration: 4.0, floatDelay: 0.0  },
  { label: "React",      top: "6%",  right: "3%",  floatDuration: 5.0, floatDelay: 0.5  },
  { label: "Node.js",    bottom: "10%", left: "4%", floatDuration: 4.5, floatDelay: 1.0  },
  { label: "Supabase",   bottom: "8%",  right: "3%", floatDuration: 5.5, floatDelay: 1.5  },
  { label: "TypeScript", top: "52%", right: "1%",  floatDuration: 3.8, floatDelay: 0.8  },
];

const KODEARA_LETTERS = "KODEARA".split("");

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Star Icon SVG                                                               */
/* ─────────────────────────────────────────────────────────────────────────── */

function StarIcon({ size = 52, color = "white" }: { size?: number; color?: string }) {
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

export default function HeroSection() {
  /* ── Logo screen state ── */
  const [logoVisible, setLogoVisible] = useState(true);
  const [logoExited, setLogoExited] = useState(false);
  const hasExited = useRef(false);

  /* ── Refs ── */
  const revealScreenRef  = useRef<HTMLDivElement>(null);
  const starRef          = useRef<HTMLDivElement>(null);
  const letterRefs       = useRef<(HTMLSpanElement | null)[]>([]);
  const scrollHintRef    = useRef<HTMLDivElement>(null);
  const heroSectionRef   = useRef<HTMLDivElement>(null);
  const badgeRef         = useRef<HTMLDivElement>(null);
  const headingLine1Ref  = useRef<HTMLSpanElement>(null);
  const headingLine2Ref  = useRef<HTMLSpanElement>(null);
  const headingLine3Ref  = useRef<HTMLSpanElement>(null);
  const descRef          = useRef<HTMLParagraphElement>(null);
  const btn1Ref          = useRef<HTMLButtonElement>(null);
  const btn2Ref          = useRef<HTMLButtonElement>(null);
  const tagRefs          = useRef<(HTMLDivElement | null)[]>([]);
  const cardRef          = useRef<HTMLDivElement>(null);
  
  /* ── Mouse Parallax ── */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothOptions = { damping: 20, stiffness: 50, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, smoothOptions);
  const smoothMouseY = useSpring(mouseY, smoothOptions);

  /* ── Precomputed tag transforms (hooks must be at top level) ── */
  // TECH_TAGS has 5 items (indices 0-4). Even indices are "left", odd are "right".
  const tagX0 = useTransform(smoothMouseX, [-1, 1], [-20, 20]);
  const tagY0 = useTransform(smoothMouseY, [-1, 1], [-20, 20]);
  const tagX1 = useTransform(smoothMouseX, [-1, 1], [20, -20]);
  const tagY1 = useTransform(smoothMouseY, [-1, 1], [20, -20]);
  const tagX2 = useTransform(smoothMouseX, [-1, 1], [-20, 20]);
  const tagY2 = useTransform(smoothMouseY, [-1, 1], [-20, 20]);
  const tagX3 = useTransform(smoothMouseX, [-1, 1], [20, -20]);
  const tagY3 = useTransform(smoothMouseY, [-1, 1], [20, -20]);
  const tagX4 = useTransform(smoothMouseX, [-1, 1], [-20, 20]);
  const tagY4 = useTransform(smoothMouseY, [-1, 1], [-20, 20]);
  const tagTransforms = [
    { x: tagX0, y: tagY0 },
    { x: tagX1, y: tagY1 },
    { x: tagX2, y: tagY2 },
    { x: tagX3, y: tagY3 },
    { x: tagX4, y: tagY4 },
  ];

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 2; // -1 to 1
    const y = (clientY / innerHeight - 0.5) * 2; // -1 to 1
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY]);

  /* ── exitLogoScreen — GSAP timeline based exit ── */
  const exitLogoScreen = useCallback(() => {
    if (hasExited.current) return;
    hasExited.current = true;

    const screen = revealScreenRef.current;
    if (screen) {
      screen.style.transition = "opacity 0.7s ease";
      screen.style.opacity = "0";
      setTimeout(() => {
        setLogoVisible(false);
        setLogoExited(true);
        initHeroAnimations();
      }, 700);
    } else {
      setLogoVisible(false);
      setLogoExited(true);
      initHeroAnimations();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── GSAP logo intro sequence ── */
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setLogoVisible(false);
      setLogoExited(true);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline();
    gsap.set(starRef.current, { opacity: 0, scale: 0.8, rotation: -180 });
    gsap.set(letterRefs.current, { opacity: 0, y: 40 });
    gsap.set(scrollHintRef.current, { opacity: 0 });

    tl.to(starRef.current, { opacity: 1, scale: 1, rotation: 0, duration: 0.9, ease: "power3.out" }, 0.3);
    tl.to(letterRefs.current, { y: 0, opacity: 1, stagger: 0.06, duration: 0.6, ease: "power2.out" }, 0.7);

    const pulseTargets = [starRef.current, ...letterRefs.current.filter(Boolean)] as HTMLElement[];
    tl.to(pulseTargets, { scale: 1.03, duration: 0.4, ease: "sine.inOut" }, 1.8)
      .to(pulseTargets, { scale: 1, duration: 0.4, ease: "sine.inOut" });

    tl.to(scrollHintRef.current, { opacity: 1, duration: 0.5 }, 2.6);

    return () => { tl.kill(); };
  }, []);

  /* ── Scroll exit + auto-exit ── */
  useEffect(() => {
    /* Auto-exit fallback after 4s */
    const autoExit = setTimeout(() => exitLogoScreen(), 4000);

    /* Attach scroll listener after 500ms to avoid instant trigger */
    const onScroll = () => {
      if (window.scrollY > 5) exitLogoScreen();
    };
    const attachTimer = setTimeout(() => {
      window.addEventListener("scroll", onScroll, { passive: true });
    }, 500);

    return () => {
      clearTimeout(autoExit);
      clearTimeout(attachTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [exitLogoScreen]);

  /* ── Lock scroll while loading ── */
  useEffect(() => {
    if (logoVisible) {
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [logoVisible]);

  /* ── Phase 2 — Flat timeline hero animations (called after logo exits) ── */
  function initHeroAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Desktop animations
      gsap.fromTo("#hero-badge",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out",
          scrollTrigger: { trigger: "#hero-badge", start: "top 90%" } }
      );

      gsap.fromTo(".hero-heading-line",
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: "#hero-heading", start: "top 85%" } }
      );

      gsap.fromTo("#hero-desc",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, delay: 0.3, ease: "power2.out",
          scrollTrigger: { trigger: "#hero-desc", start: "top 85%" } }
      );

      gsap.fromTo(".hero-cta-btn",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: "#hero-ctas", start: "top 85%" } }
      );

      tagRefs.current.forEach((tag, i) => {
        if (!tag) return;
        const tagData = TECH_TAGS[i];
        gsap.fromTo(tag,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)",
            delay: i * 0.1,
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: "top 70%",
            },
          onComplete: () => {
            gsap.to(tag, { y: -8, duration: tagData.floatDuration,
              ease: "sine.inOut", repeat: -1, yoyo: true, delay: tagData.floatDelay });
            },
          }
        );
      });

      if (cardRef.current) {
        gsap.fromTo(cardRef.current,
          { opacity: 0, y: 60, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: {
              trigger: cardRef.current,
              start: "top 85%",
            },
          onComplete: () => {
              if (!cardRef.current) return;
            gsap.to(cardRef.current, { y: -6, duration: 4, ease: "sine.inOut", repeat: -1, yoyo: true });
            },
          }
        );
      }
    });

    mm.add("(max-width: 767px)", () => {
      // Mobile animations
      const tl = gsap.timeline({
        scrollTrigger: { trigger: "#hero-badge", start: "top 95%" }
      });
      tl.fromTo("#hero-badge", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 })
        .fromTo(".hero-heading-line", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, "-=0.2")
        .fromTo("#hero-desc", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")
        .fromTo(".hero-cta-btn", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, "-=0.2");

      if (cardRef.current) {
        gsap.fromTo(cardRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out",
            scrollTrigger: {
              trigger: cardRef.current,
              start: "top 90%",
            }
          }
        );
      }
    });
  }

  /* ─────────────────────────────────────────────────────────────────────── */
  /*  Render                                                                  */
  /* ─────────────────────────────────────────────────────────────────────── */

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* PHASE 1 — Logo Reveal Screen */}
      {logoVisible && (
        <div
          id="logo-reveal-screen"
          ref={revealScreenRef}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            background: "#0d0f12",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            opacity: 1,
            pointerEvents: logoExited ? "none" : "all",
          }}
        >
        {/* Logo lockup */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            ref={starRef}
            style={{ marginRight: 16, willChange: "transform, opacity" }}
          >
            <StarIcon size={52} color="white" />
          </div>

          <div style={{ display: "flex", alignItems: "baseline" }}>
            {KODEARA_LETTERS.map((letter, i) => (
              <span
                key={i}
                ref={(el) => { letterRefs.current[i] = el; }}
                style={{
                  fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                  fontSize: "clamp(36px, 6vw, 72px)",
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "0.12em",
                  display: "inline-block",
                  willChange: "transform, opacity",
                }}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div
          ref={scrollHintRef}
          style={{
            marginTop: 48,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: 0,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.3)",
              textTransform: "uppercase",
            }}
          >
            scroll to enter
          </span>
          <div className="hero-chevron-bounce">
            <ChevronDown size={16} style={{ color: "rgba(255,255,255,0.3)" }} />
          </div>
        </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* PHASE 2 — Actual Hero Section */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <div
        ref={heroSectionRef}
        onMouseMove={handleMouseMove}
        style={{
          position: "relative",
          minHeight: "100vh",
          background: "#F5F4EF",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 24px",
        }}
      >
        {/* ── Dot Grid Background ── */}
        <div
          className="hero-bg-element"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(circle, #C8C6BE 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            opacity: 0.4,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* ── Large Circle Geometry ── */}
        <motion.div
          className="hero-bg-element"
          style={{
            position: "absolute",
            top: -200,
            right: -200,
            width: "max(500px, 80vw)",
            height: "max(500px, 80vw)",
            borderRadius: "50%",
            border: "1px solid #E0DED6",
            opacity: 0.5,
            pointerEvents: "none",
            zIndex: 0,
            x: useTransform(smoothMouseX, [-1, 1], [-40, 40]),
            y: useTransform(smoothMouseY, [-1, 1], [-40, 40]),
          }}
        />

        {/* ── Floating Tech Tags (hidden on mobile) ── */}
        <div
          className="hero-tags-container hidden md:block"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 2,
          }}
        >
          {TECH_TAGS.map((tag, i) => (
            <motion.div
              key={tag.label}
              ref={(el) => { tagRefs.current[i] = el; }}
              style={{
                position: "absolute",
                top:    tag.top,
                bottom: tag.bottom,
                left:   tag.left,
                right:  tag.right,
                background: "white",
                border: "1px solid #E0DED6",
                borderRadius: 999,
                padding: "6px 14px",
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 12,
                color: "#6B6A65",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                willChange: "transform, opacity",
                opacity: 0,
                whiteSpace: "nowrap",
                x: tagTransforms[i].x,
                y: tagTransforms[i].y,
              }}
              className="hero-tech-tag"
            >
              {tag.label}
            </motion.div>
          ))}
        </div>

        {/* ── Main Content ── */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 900,
            width: "100%",
            textAlign: "center",
            paddingTop: "clamp(80px, 15vh, 120px)",
            paddingBottom: "clamp(40px, 10vh, 80px)",
          }}
        >
          {/* A. Badge */}
          <div
            id="hero-badge"
            ref={badgeRef}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid #E0DED6",
              background: "#EEEEE8",
              padding: "6px 14px",
              borderRadius: 999,
              marginBottom: 32,
              opacity: 1,
            }}
          >
            <span
              className="badge-pulse-dot"
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#22c55e",
                display: "inline-block",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 12,
                color: "#6B6A65",
                letterSpacing: "0.04em",
              }}
            >
              Available for Projects · {new Date().getFullYear()}
            </span>
          </div>

          {/* B. Main Heading */}
          <h1
            id="hero-heading"
            style={{
              fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(44px, 8vw, 96px)",
              color: "#0d0f12",
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              margin: 0,
            }}
          >
            <div style={{ overflow: "hidden", paddingBottom: 4 }}>
              <span
                ref={headingLine1Ref}
                className="hero-heading-line"
              style={{ display: "block", opacity: 1, willChange: "transform, opacity" }}
              >
                We Build
              </span>
            </div>
            <div style={{ overflow: "hidden", paddingBottom: 4 }}>
              <span
                ref={headingLine2Ref}
                className="hero-heading-line"
                style={{
                  display: "block",
                opacity: 1,
                willChange: "transform, opacity",
                  color: "transparent",
                  background: "linear-gradient(135deg, #0d0f12 0%, #5B3FE4 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                Digital Products
              </span>
            </div>
            <div style={{ overflow: "hidden", paddingBottom: 4 }}>
              <span
                ref={headingLine3Ref}
                className="hero-heading-line"
              style={{ display: "block", opacity: 1, willChange: "transform, opacity" }}
              >
                That Matter.
              </span>
            </div>
          </h1>

          {/* C. Description */}
          <p
            id="hero-desc"
            ref={descRef}
            style={{
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 17,
              color: "#6B6A65",
              maxWidth: 520,
              lineHeight: 1.65,
              margin: "24px auto 0",
              opacity: 1,
              willChange: "transform, opacity",
            }}
          >
            Kodeara builds web apps, software, and SaaS products that solve
            real problems — not just look good on a portfolio.
          </p>

          {/* D. CTA Buttons */}
          <div
            id="hero-ctas"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              justifyContent: "center",
              marginTop: 40,
            }}
          >
            <button
              ref={btn1Ref}
              className="hero-btn-primary hero-cta-btn"
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) {
                  const top = el.getBoundingClientRect().top + window.scrollY - 80;
                  window.scrollTo({ top, behavior: "smooth" });
                }
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#0d0f12",
                color: "white",
                padding: "14px 30px",
                borderRadius: 999,
                fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s ease",
                opacity: 1,
                willChange: "transform, opacity",
              }}
            >
              Start a Project
              <span className="hero-btn-arrow" style={{ display: "inline-flex", transition: "transform 0.2s ease" }}>
                <ArrowRight size={14} />
              </span>
            </button>

            <button
              ref={btn2Ref}
              className="hero-btn-secondary hero-cta-btn"
              onClick={() => {
                const el = document.getElementById("work");
                if (el) {
                  const top = el.getBoundingClientRect().top + window.scrollY - 80;
                  window.scrollTo({ top, behavior: "smooth" });
                }
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "transparent",
                border: "1.5px solid #E0DED6",
                color: "#0d0f12",
                padding: "14px 30px",
                borderRadius: 999,
                fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease",
                opacity: 1,
                willChange: "transform, opacity",
              }}
            >
              View Our Work
            </button>
          </div>

          {/* E. Preview / Mockup Card */}
          <div
            ref={cardRef}
            style={{
              background: "white",
              border: "1px solid #E0DED6",
              borderRadius: 16,
              padding: 16,
              maxWidth: 480,
              margin: "48px auto 0",
              boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
              opacity: 1,
              willChange: "transform, opacity",
            }}
          >
            {/* Fake browser bar */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FF5F57", display: "inline-block" }} />
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FEBC2E", display: "inline-block" }} />
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#28C840", display: "inline-block" }} />
            </div>

            {/* Fake preview content */}
            <div
              style={{
                background: "#F5F4EF",
                borderRadius: 8,
                height: 160,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <StarIcon size={20} color="#5B3FE4" />
              <span
                style={{
                  fontFamily: "var(--font-body), Inter, sans-serif",
                  fontSize: 13,
                  color: "#A8A8A0",
                }}
              >
                kodeara.in
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
