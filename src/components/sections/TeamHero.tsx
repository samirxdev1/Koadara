"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import TeamCard, { TeamMember } from "@/components/ui/TeamCard";

gsap.registerPlugin(ScrollTrigger);

const TEAM: TeamMember[] = [
  {
    id: 1,
    name: "Samir Mansuri",
    role: "Founder & Full Stack Dev",
    bio: "BCA student turned agency founder. Building web products since 9th standard. Obsessed with clean code, fast websites, and solving real problems for real people.",
    image: "",
    initials: "SM",
    avatarBg: "#EDE9FF",
    avatarColor: "#5B3FE4",
    badge: "Founder",
    badgeBg: "#EDE9FF",
    badgeColor: "#5B3FE4",
    skills: ["Next.js", "React", "Node.js", "Supabase", "GSAP"],
    social: {
      github: "https://github.com/Samir720",
      instagram: "https://instagram.com/kodeara",
      linkedin: "",
      twitter: "",
    },
    location: "Godhra, Gujarat 🇮🇳",
    available: true,
  },
  {
    id: 2,
    name: "Team Member",
    role: "UI/UX Designer",
    bio: "Creating beautiful, intuitive interfaces that users love. Figma wizard with an eye for detail and a passion for pixel-perfect design.",
    image: "",
    initials: "TM",
    avatarBg: "#ECFDF5",
    avatarColor: "#059669",
    badge: "Designer",
    badgeBg: "#ECFDF5",
    badgeColor: "#059669",
    skills: ["Figma", "Framer", "Tailwind", "Design Systems"],
    social: { github: "", instagram: "", linkedin: "", twitter: "" },
    location: "Gujarat, India 🇮🇳",
    available: true,
  },
  {
    id: 3,
    name: "Team Member",
    role: "Backend Developer",
    bio: "Building the invisible layer that makes everything work. API architect, database optimizer, and performance obsessive.",
    image: "",
    initials: "TM",
    avatarBg: "#EFF6FF",
    avatarColor: "#2563EB",
    badge: "Backend",
    badgeBg: "#EFF6FF",
    badgeColor: "#2563EB",
    skills: ["Node.js", "PostgreSQL", "Redis", "Docker"],
    social: { github: "", instagram: "", linkedin: "", twitter: "" },
    location: "Gujarat, India 🇮🇳",
    available: false,
  },
];

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  displayValue: string;
}

export default function TeamHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const STATS: StatItem[] = [
    { value: 3, suffix: "+", label: "Team Members", displayValue: "3+" },
    { value: 15, suffix: "+", label: "Projects Built", displayValue: "15+" },
    { value: 100, suffix: "%", label: "Client Satisfaction", displayValue: "100%" },
  ];

  const [counts, setCounts] = useState([0, 0, 0]);

  useEffect(() => {
    // Hero entrance timeline (fires on mount)
    const tl = gsap.timeline();

    tl.fromTo(labelRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.3)
      .fromTo([line1Ref.current, line2Ref.current], { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out" }, 0.5)
      .fromTo(descRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.9)
      .fromTo(statsRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 1.1);

    // Counter animation
    const targets = [3, 15, 100];
    const duration = 1500;
    const startTime = performance.now() + 1100;

    function tick(now: number) {
      const elapsed = Math.max(0, now - startTime);
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(targets.map((t) => Math.round(eased * t)));
      if (progress < 1) requestAnimationFrame(tick);
    }
    const raf = requestAnimationFrame(tick);

    // Cards scroll trigger
    const cards = gridRef.current?.querySelectorAll(".team-card");
    if (cards && cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 60, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 75%",
          },
        }
      );
    }

    // CTA scroll trigger
    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 80%",
          },
        }
      );
    }

    return () => {
      cancelAnimationFrame(raf);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const formatCount = (index: number) => {
    const suffixes = ["+", "+", "%"];
    return `${counts[index]}${suffixes[index]}`;
  };

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#F5F4EF",
        paddingTop: 160,
        paddingBottom: 0,
        paddingLeft: 24,
        paddingRight: 24,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      {/* Circle outline */}
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 600,
          height: 600,
          border: "1px solid #E0DED6",
          borderRadius: "50%",
          opacity: 0.4,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* HERO HEADER */}
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1, paddingBottom: 80 }}>
        <span
          ref={labelRef}
          style={{
            border: "1px solid #E0DED6",
            background: "transparent",
            borderRadius: 999,
            padding: "5px 14px",
            fontFamily: "var(--font-body),Inter,sans-serif",
            fontSize: 11,
            fontWeight: 500,
            color: "#A8A8A0",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            display: "inline-block",
            opacity: 0,
          }}
        >
          The Team
        </span>

        <h1
          style={{
            fontFamily: "var(--font-heading),'Space Grotesk',sans-serif",
            fontWeight: 800,
            fontSize: "clamp(40px, 6vw, 80px)",
            color: "#0d0f12",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginTop: 16,
            marginBottom: 0,
          }}
        >
          <span ref={line1Ref} style={{ display: "block", opacity: 0 }}>The People</span>
          <span
            ref={line2Ref}
            style={{
              display: "block",
              opacity: 0,
              textDecoration: "underline",
              textDecorationStyle: "wavy",
              textDecorationColor: "#E0DED6",
              textUnderlineOffset: 8,
            }}
          >
            Behind Kodeara.
          </span>
        </h1>

        <p
          ref={descRef}
          style={{
            fontFamily: "var(--font-body),Inter,sans-serif",
            fontSize: 17,
            color: "#6B6A65",
            lineHeight: 1.65,
            maxWidth: 480,
            margin: "20px auto 0",
            opacity: 0,
          }}
        >
          Small team. Big output. We are a tight-knit group of builders, designers, and problem-solvers who care deeply about the work we ship.
        </p>

        {/* Stats */}
        <div ref={statsRef} style={{ marginTop: 48, display: "flex", justifyContent: "center", alignItems: "center", gap: 0, opacity: 0 }}>
          {STATS.map((stat, i) => (
            <React.Fragment key={stat.label}>
              <div style={{ textAlign: "center", padding: "0 40px" }}>
                <div style={{ fontFamily: "var(--font-heading),'Space Grotesk',sans-serif", fontWeight: 800, fontSize: 36, color: "#0d0f12", letterSpacing: "-0.03em" }}>
                  {formatCount(i)}
                </div>
                <div style={{ fontFamily: "var(--font-body),Inter,sans-serif", fontSize: 13, color: "#A8A8A0", marginTop: 4 }}>
                  {stat.label}
                </div>
              </div>
              {i < STATS.length - 1 && (
                <div style={{ width: 1, height: 40, background: "#E0DED6", alignSelf: "center", flexShrink: 0 }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* TEAM GRID */}
      <div
        ref={gridRef}
        className="team-grid"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "80px 0 120px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
        }}
      >
        {TEAM.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>

      {/* JOIN THE TEAM CTA */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 0 120px" }}>
        <div
          ref={ctaRef}
          style={{
            background: "#0d0f12",
            borderRadius: 24,
            padding: "56px 64px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 40,
            position: "relative",
            overflow: "hidden",
            opacity: 0,
          }}
        >
          {/* Watermark */}
          <div style={{ position: "absolute", right: 60, top: "50%", transform: "translateY(-50%)", fontFamily: "var(--font-heading),'Space Grotesk',sans-serif", fontWeight: 900, fontSize: 200, color: "rgba(255,255,255,0.02)", pointerEvents: "none", lineHeight: 1, userSelect: "none" }}>
            +
          </div>

          {/* Left */}
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ fontFamily: "var(--font-body),Inter,sans-serif", fontSize: 11, fontWeight: 500, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              We&apos;re Growing
            </div>
            <h2 style={{ fontFamily: "var(--font-heading),'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "clamp(28px, 4vw, 48px)", color: "#FFFFFF", letterSpacing: "-0.03em", lineHeight: 1.1, marginTop: 10, marginBottom: 0 }}>
              Want to join<br />the team?
            </h2>
            <p style={{ fontFamily: "var(--font-body),Inter,sans-serif", fontSize: 15, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, marginTop: 14, maxWidth: 400, marginBottom: 0 }}>
              We are always looking for talented developers, designers, and builders. Reach out.
            </p>
          </div>

          {/* Right — Buttons */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", flexShrink: 0, position: "relative", zIndex: 1 }}>
            <a
              href="mailto:hello@kodeara.in"
              className="cta-btn-primary"
              style={{
                background: "#FFFFFF",
                color: "#0d0f12",
                padding: "13px 26px",
                borderRadius: 999,
                fontFamily: "var(--font-heading),'Space Grotesk',sans-serif",
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 8,
                transition: "all 0.25s ease",
                border: "none",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.9)"; const arrow = e.currentTarget.querySelector(".cta-arrow") as HTMLElement; if (arrow) arrow.style.transform = "translateX(4px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#FFFFFF"; const arrow = e.currentTarget.querySelector(".cta-arrow") as HTMLElement; if (arrow) arrow.style.transform = "translateX(0)"; }}
            >
              Send Your Work
              <ArrowRight size={14} className="cta-arrow" style={{ transition: "transform 0.25s ease" }} />
            </a>
            <a
              href="#"
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.7)",
                padding: "13px 26px",
                borderRadius: 999,
                fontFamily: "var(--font-heading),'Space Grotesk',sans-serif",
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)"; e.currentTarget.style.color = "#FFFFFF"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
            >
              View Open Roles
            </a>
          </div>
        </div>
      </div>


    </section>
  );
}
