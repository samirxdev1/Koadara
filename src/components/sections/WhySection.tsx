"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, Users, Package } from "lucide-react";

export default function WhySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerLeftRef = useRef<HTMLDivElement>(null);
  const headerRightRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dividerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReduced) {
      // Header animations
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

      // Animated line draw between blocks
      if (dividerRefs.current.length > 0 && gridRef.current) {
        gsap.fromTo(
          dividerRefs.current,
          { scaleY: 0, transformOrigin: "top" },
          {
            scaleY: 1,
            duration: 1.2,
            stagger: 0.3,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 70%",
            },
          }
        );
      }

      // Reason block entrance
      if (blockRefs.current.length > 0 && gridRef.current) {
        gsap.fromTo(
          blockRefs.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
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

      // Icon entrance
      if (iconRefs.current.length > 0 && gridRef.current) {
        gsap.fromTo(
          iconRefs.current,
          { scale: 0.5, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.15,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 70%",
            },
          }
        );
      }

      // Closing Statement (Bottom)
      if (bottomRef.current) {
        gsap.fromTo(
          bottomRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bottomRef.current,
              start: "top 80%",
            },
          }
        );
      }

      // Parallax background numbers
      gsap.utils.toArray<Element>('.why-bg-num').forEach((el) => {
        gsap.to(el, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const reasons = [
    {
      num: "01",
      icon: <Zap size={22} color={hoveredIndex === 0 ? "white" : "#0d0f12"} style={{ transition: "all 0.25s ease" }} />,
      title: "We Move Fast.",
      description: "Most agencies take weeks to start. We scope, plan, and begin building within days — without cutting corners on quality.",
    },
    {
      num: "02",
      icon: <Users size={22} color={hoveredIndex === 1 ? "white" : "#0d0f12"} style={{ transition: "all 0.25s ease" }} />,
      title: "We Stay Invested.",
      description: "We treat every client project like it is our own startup. Your growth metrics matter to us as much as they matter to you.",
    },
    {
      num: "03",
      icon: <Package size={22} color={hoveredIndex === 2 ? "white" : "#0d0f12"} style={{ transition: "all 0.25s ease" }} />,
      title: "We Build Products.",
      description: "We think like product builders, not just coders. We question assumptions, suggest better solutions, and focus on what ships and scales.",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        background: "#F5F4EF",
        padding: "120px 24px",
        position: "relative",
      }}
    >
      <style>{`
        .why-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0;
          margin-top: 80px;
        }
        @media (max-width: 767px) {
          .why-grid {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .why-divider {
            display: none !important;
          }
          .why-block {
            padding: 0 !important;
          }
        }
      `}</style>

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* ── Section Header ── */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 40,
            flexWrap: "wrap",
          }}
        >
          {/* Left column */}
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
              Why Us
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
              Why Teams
              <br />
              Choose Kodeara.
            </h2>
          </div>

          {/* Right column */}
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
              We are not the biggest agency. But we are the most invested. Every
              project gets our full attention, every time.
            </p>
          </div>
        </div>

        {/* ── 3 Reason Blocks (Main Content) ── */}
        <div ref={gridRef} className="why-grid" style={{ position: "relative" }}>
          {reasons.map((reason, i) => (
            <div
              key={reason.num}
              ref={(el) => {
                blockRefs.current[i] = el;
              }}
              className="why-block"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                position: "relative",
                padding: i === 0 ? "0 48px 0 0" : "0 48px",
              }}
            >
              {/* Vertical divider (except last block) */}
              {i < reasons.length - 1 && (
                <div
                  className="why-divider"
                  ref={(el) => {
                    dividerRefs.current[i] = el;
                  }}
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "10%",
                    height: "80%",
                    width: 1,
                    background: "#E0DED6",
                    transformOrigin: "top",
                  }}
                />
              )}

              {/* Background number */}
              <div
                className="why-bg-num"
                style={{
                  position: "absolute",
                  top: -20,
                  left: i === 0 ? -10 : 0, // matching prompt "top: -20px, left: -10px (or 0)"
                  fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                  fontSize: 120,
                  fontWeight: 900,
                  color: "rgba(0,0,0,0.04)",
                  lineHeight: 1,
                  pointerEvents: "none",
                  userSelect: "none",
                  letterSpacing: "-0.05em",
                  zIndex: 0,
                  willChange: "transform",
                }}
              >
                {reason.num}
              </div>

              {/* Icon container */}
              <div
                ref={(el) => {
                  iconRefs.current[i] = el;
                }}
                style={{
                  width: 48,
                  height: 48,
                  background: hoveredIndex === i ? "#0d0f12" : "#EEEEE8",
                  border: "1px solid #E0DED6",
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  zIndex: 1,
                  transform: hoveredIndex === i ? "scale(1.05)" : "scale(1)",
                  transition: "all 0.25s ease",
                }}
              >
                {reason.icon}
              </div>

              {/* Small reason number */}
              <div
                style={{
                  fontFamily: "var(--font-body), Inter, sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#0d0f12",
                  letterSpacing: "0.1em",
                  marginTop: 24,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {reason.num}
              </div>

              {/* Reason title */}
              <h3
                style={{
                  fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#0d0f12",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  marginTop: 10,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {reason.title}
              </h3>

              {/* Reason description */}
              <p
                style={{
                  fontFamily: "var(--font-body), Inter, sans-serif",
                  fontSize: 15,
                  color: "#6B6A65",
                  lineHeight: 1.65,
                  marginTop: 14,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* ── Closing Statement ── */}
        <div
          ref={bottomRef}
          style={{
            marginTop: 100,
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
              fontSize: "clamp(32px, 4vw, 56px)",
              fontWeight: 800,
              color: "#0d0f12",
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            Ready to build something real?
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 16,
              color: "#6B6A65",
              marginTop: 12,
              margin: "12px 0 0",
            }}
          >
            No retainers. No fluff. Just results.
          </p>
        </div>
      </div>
    </section>
  );
}
