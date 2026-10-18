"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TESTIMONIALS = [
  {
    name: "Zakwan Kadva",
    title: "CEO, Grabpdf.in",
    quote: "Kodeara built and scaled our digital product platform with flawless, smooth online transactions. The user experience is seamless and our sales have skyrocketed.",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Zakwan",
  },
  {
    name: "Sneha Patel",
    title: "Marketing Director, SportZY",
    quote: "Fast, reliable, and incredibly talented. They didn't just build a website; they built a scalable e-commerce engine for us.",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Sneha",
  },
  {
    name: "Amit Desai",
    title: "CEO, TechFlow",
    quote: "I've worked with many agencies, but Kodeara stands out. Their attention to detail and product mindset is unmatched.",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Amit",
  },
  {
    name: "Priya Singh",
    title: "Operations, CloudSync",
    quote: "The whole process was seamless. They delivered exactly what they promised, on time, and the quality of code was excellent.",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Priya",
  },
  {
    name: "Vikram Mehta",
    title: "Product Manager, Innovate AI",
    quote: "They understand both design and engineering perfectly. The AI integration they did for our platform is running flawlessly.",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Vikram",
  },
  {
    name: "Neha Gupta",
    title: "Founder, StyleConnect",
    quote: "Amazing team! They are communicative, proactive, and truly care about the success of your business. Highly recommend.",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Neha",
  }
];

function StarIcon({ size = 20, color = "#5B3FE4" }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export default function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReduced) {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 80%",
            },
          }
        );
      }

      if (cardsRef.current.length > 0) {
        gsap.fromTo(
          cardsRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsRef.current[0],
              start: "top 85%",
            },
          }
        );
      }
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      style={{
        background: "#F5F4EF",
        padding: "120px 24px",
        position: "relative",
      }}
    >
      <style>{`
        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-top: 64px;
        }
        @media (max-width: 1023px) {
          .testimonial-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 767px) {
          .testimonial-grid {
            grid-template-columns: 1fr;
          }
          .testimonial-card-wrapper:nth-child(2n) {
            margin-top: 0 !important;
          }
          .testimonial-card-wrapper:nth-child(3n) {
            margin-top: 0 !important;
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

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div ref={headerRef} style={{ textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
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
            Wall of Love
          </div>
          <h2
            style={{
              fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(36px, 5vw, 56px)",
              color: "#0d0f12",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              margin: "16px 0 0",
            }}
          >
            What Our Clients Say
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 16,
              color: "#6B6A65",
              lineHeight: 1.65,
              margin: "16px 0 0",
            }}
          >
            Don&apos;t just take our word for it. Here is what founders and teams have to say about working with Kodeara.
          </p>
        </div>

        <div className="testimonial-grid">
          {TESTIMONIALS.map((testimonial, i) => (
            <div
              key={i}
              className="testimonial-card-wrapper"
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              style={{
                marginTop: i % 3 === 1 ? 40 : i % 3 === 2 ? 20 : 0,
              }}
            >
              <div
                className="testimonial-card group"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E0DED6",
                  borderRadius: 16,
                  padding: 32,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 40px rgba(0,0,0,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div>
                  <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} />
                    ))}
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-body), Inter, sans-serif",
                      fontSize: 15,
                      color: "#0d0f12",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    &quot;{testimonial.quote}&quot;
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 24 }}>
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    style={{
                      borderRadius: "50%",
                      background: "#F5F4EF",
                      objectFit: "cover",
                    }}
                    unoptimized
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                        fontSize: 15,
                        fontWeight: 700,
                        color: "#0d0f12",
                      }}
                    >
                      {testimonial.name}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-body), Inter, sans-serif",
                        fontSize: 13,
                        color: "#6B6A65",
                      }}
                    >
                      {testimonial.title}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
