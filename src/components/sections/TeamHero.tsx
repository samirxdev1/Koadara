"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TEAM_MEMBERS } from "@/constants/team";
import TeamCard from "@/components/ui/TeamCard";

gsap.registerPlugin(ScrollTrigger);

// ─── Inline SVG Icons ────────────────────────────────────────────────────────

function IconArrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ─── TeamHero ────────────────────────────────────────────────────────────────

export default function TeamHero() {
  const labelRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [ctaHovered, setCtaHovered] = React.useState(false);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      labelRef.current,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55 },
      0.25
    )
      .fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75 },
        0.4
      )
      .fromTo(
        subtextRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.65
      );

    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 85%",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      style={{
        background: "#F5F4EF",
        paddingTop: 140,
        paddingBottom: 0,
        paddingLeft: 24,
        paddingRight: 24,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Dot grid background ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── Decorative ring ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -220,
          right: -220,
          width: 600,
          height: 600,
          border: "1px solid #E4E2DA",
          borderRadius: "50%",
          opacity: 0.5,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ─────────────────── HERO HEADER ─────────────────────────────── */}
      <div
        style={{
          maxWidth: 680,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          paddingBottom: 80,
        }}
      >
        {/* Label */}
        <span
          ref={labelRef}
          style={{
            display: "inline-block",
            border: "1px solid #E4E2DA",
            borderRadius: 999,
            padding: "5px 16px",
            fontFamily: "var(--font-body),Inter,sans-serif",
            fontSize: 11,
            fontWeight: 600,
            color: "#5B3FE4",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            opacity: 0,
          }}
        >
          Our Team
        </span>

        {/* Heading */}
        <h1
          id="team-heading"
          ref={headingRef}
          style={{
            fontFamily: "var(--font-heading),'Space Grotesk',sans-serif",
            fontWeight: 800,
            fontSize: "clamp(38px, 6vw, 72px)",
            color: "#16141F",
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
            marginTop: 20,
            marginBottom: 0,
            opacity: 0,
          }}
        >
          The people behind
          <br />
          <span
            style={{
              backgroundImage: "linear-gradient(135deg, #5B3FE4, #8B5CF6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Kodeara
          </span>
        </h1>

        {/* Subtext */}
        <p
          ref={subtextRef}
          style={{
            fontFamily: "var(--font-body),Inter,sans-serif",
            fontSize: 17,
            color: "#6B6880",
            lineHeight: 1.65,
            maxWidth: 480,
            margin: "22px auto 0",
            opacity: 0,
          }}
        >
          A small, remote-first team building websites, software and AI
          solutions for growing businesses.
        </p>
      </div>

      {/* ─────────────────── TEAM GRID ───────────────────────────────── */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 0 120px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Responsive grid via inline style + injected media rule */}
        <style>{`
          .team-members-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 32px 32px;
          }
          @media (min-width: 1200px) {
            .team-members-grid {
              grid-template-columns: repeat(${TEAM_MEMBERS.length > 6 ? 4 : 3}, 1fr);
            }
          }
          @media (max-width: 1023px) {
            .team-members-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }
          @media (max-width: 639px) {
            .team-members-grid {
              grid-template-columns: 1fr;
              max-width: 360px;
              margin-left: auto;
              margin-right: auto;
            }
          }
        `}</style>

        <ul
          className="team-members-grid"
          style={{ padding: 0, margin: 0 }}
          aria-label="Team members"
        >
          {TEAM_MEMBERS.map((member, i) => (
            <TeamCard key={member.id} member={member} index={i} />
          ))}
        </ul>
      </div>

      {/* ─────────────────── CLOSING CTA STRIP ──────────────────────── */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 0 120px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          ref={ctaRef}
          style={{
            borderTop: "1px solid #E4E2DA",
            paddingTop: 64,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 28,
            opacity: 0,
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-body),Inter,sans-serif",
                fontSize: 11,
                fontWeight: 600,
                color: "#A3A0B8",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Want to work with us?
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading),'Space Grotesk',sans-serif",
                fontWeight: 700,
                fontSize: "clamp(26px, 3.5vw, 40px)",
                color: "#16141F",
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
                margin: 0,
              }}
            >
              Let&apos;s build something great together.
            </h2>
          </div>

          <a
            href="/#contact"
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            aria-label="Go to the contact section"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: ctaHovered ? "#4A31C4" : "#5B3FE4",
              color: "#FFFFFF",
              fontFamily: "var(--font-heading),'Space Grotesk',sans-serif",
              fontSize: 15,
              fontWeight: 700,
              padding: "14px 30px",
              borderRadius: 999,
              textDecoration: "none",
              transition: "background 0.25s ease-out, transform 0.2s ease-out",
              transform: ctaHovered ? "translateY(-2px)" : "translateY(0)",
              border: "none",
              cursor: "pointer",
            }}
          >
            Get in touch
            <span
              style={{
                display: "inline-flex",
                transition: "transform 0.25s ease-out",
                transform: ctaHovered ? "translateX(4px)" : "translateX(0)",
              }}
            >
              <IconArrow />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
