"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TEAM_MEMBERS } from "@/constants/team";
import TeamCard from "@/components/ui/TeamCard";

gsap.registerPlugin(ScrollTrigger);

// ─── Inline SVG Arrow ────────────────────────────────────────────────────────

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
  const labelRef    = useRef<HTMLSpanElement>(null);
  const headingRef  = useRef<HTMLHeadingElement>(null);
  const subtextRef  = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const [ctaHovered, setCtaHovered] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(labelRef.current,   { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, 0.25)
      .fromTo(headingRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, 0.4)
      .fromTo(subtextRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6  }, 0.65);

    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: ctaRef.current, start: "top 85%" },
        }
      );
    }

    return () => { ScrollTrigger.getAll().forEach((t) => t.kill()); };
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
      {/* ── Dot grid — same as HeroSection & WhySection ── */}
      <div
        aria-hidden="true"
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

      {/* ── Decorative ring — same as HeroSection ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 600,
          height: 600,
          border: "1px solid #E0DED6",
          borderRadius: "50%",
          opacity: 0.5,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ─────────────────── HERO HEADER ─────────────────────────────── */}
      <div
        style={{
          maxWidth: 700,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          paddingBottom: 80,
        }}
      >
        {/* Label pill — same style as WhySection / TestimonialSection */}
        <span
          ref={labelRef}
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
            opacity: 0,
          }}
        >
          Our Team
        </span>

        {/* Heading — same weight/size/tracking as WhySection h2 */}
        <h1
          id="team-heading"
          ref={headingRef}
          style={{
            fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(40px, 6vw, 80px)",
            color: "#0d0f12",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginTop: 16,
            marginBottom: 0,
            opacity: 0,
          }}
        >
          The People
          <br />
          {/* Accent line — mirrors HeroSection "Digital Products" gradient */}
          <span
            style={{
              color: "transparent",
              background: "linear-gradient(135deg, #0d0f12 0%, #5B3FE4 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            Behind Kodeara.
          </span>
        </h1>

        {/* Subtext — same font/size/color/lineHeight as HeroSection desc */}
        <p
          ref={subtextRef}
          style={{
            fontFamily: "var(--font-body), Inter, sans-serif",
            fontSize: 17,
            color: "#6B6A65",
            lineHeight: 1.65,
            maxWidth: 480,
            margin: "24px auto 0",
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
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 0 120px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <style>{`
          .team-members-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            column-gap: 32px;
            row-gap: 56px;
          }
          @media (min-width: 1200px) {
            .team-members-grid--many {
              grid-template-columns: repeat(4, 1fr);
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
              max-width: 340px;
              margin-left: auto;
              margin-right: auto;
            }
          }
        `}</style>

        <ul
          className={`team-members-grid${TEAM_MEMBERS.length > 6 ? " team-members-grid--many" : ""}`}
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
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 0 120px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          ref={ctaRef}
          style={{
            borderTop: "1px solid #E0DED6",
            paddingTop: 64,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 24,
            opacity: 0,
          }}
        >
          {/* Label + heading — same pattern as WhySection header */}
          <div>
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
                marginBottom: 16,
              }}
            >
              Work with us
            </div>
            <h2
              style={{
                fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(28px, 4vw, 48px)",
                color: "#0d0f12",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              Want to work with us?
            </h2>
          </div>

          {/* CTA button — same dark style as HeroSection primary button */}
          <a
            href="/#contact"
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            aria-label="Go to the contact section"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: ctaHovered ? "#1a1d24" : "#0d0f12",
              color: "#FFFFFF",
              fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              padding: "14px 30px",
              borderRadius: 999,
              textDecoration: "none",
              transition: "background 0.2s ease, transform 0.2s ease",
              transform: ctaHovered ? "scale(1.02)" : "scale(1)",
              border: "none",
              cursor: "pointer",
            }}
          >
            Get in touch
            <span
              style={{
                display: "inline-flex",
                transition: "transform 0.25s ease",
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
