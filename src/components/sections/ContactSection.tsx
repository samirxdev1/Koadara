"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, MessageCircle, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Inline SVGs for Socials                                                     */
/* ─────────────────────────────────────────────────────────────────────────── */

function GithubIcon({ size = 16, color = "currentColor", style }: { size?: number, color?: string, style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} style={style} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function InstagramIcon({ size = 16, color = "currentColor", style }: { size?: number, color?: string, style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" style={style}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function LinkedinIcon({ size = 16, color = "currentColor", style }: { size?: number, color?: string, style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" style={style}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function StarIcon({ size = 16, color = "currentColor", style }: { size?: number, color?: string, style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={style}>
      <path
        d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z"
        fill={color}
      />
    </svg>
  );
}

const PROJECT_TYPES = ["Website", "Web App", "SaaS Product", "AI Feature", "Just Consulting"];
const BUDGET_RANGES = ["< ₹25K", "₹25K–₹75K", "₹75K–₹2L", "₹2L+", "Let's Discuss"];

/* ─────────────────────────────────────────────────────────────────────────── */
/*  Component                                                                   */
/* ─────────────────────────────────────────────────────────────────────────── */

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  // Form states
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [btnHover, setBtnHover] = useState(false);

  // Social hovers
  const [ghHover, setGhHover] = useState(false);
  const [igHover, setIgHover] = useState(false);
  const [liHover, setLiHover] = useState(false);
  
  // Footer link hovers
  const [privHover, setPrivHover] = useState(false);
  const [termsHover, setTermsHover] = useState(false);
  const [footIgHover, setFootIgHover] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReduced) {
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: leftColRef.current,
              start: "top 80%",
            },
          }
        );
      }

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { opacity: 0, x: 30, scale: 0.97 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: rightColRef.current,
              start: "top 75%",
            },
          }
        );
      }
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const resetForm = () => {
    setIsSuccess(false);
    setProjectType("");
    setBudget("");
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        background: "#0d0f12",
        padding: "140px 24px 100px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @media (max-width: 767px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .footer-flex {
            flex-direction: column !important;
            gap: 20px !important;
            align-items: center !important;
            text-align: center !important;
          }
        }
      `}</style>

      {/* ── Background Elements ── */}
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 600,
          height: 600,
          background: "#5B3FE4",
          opacity: 0.05,
          filter: "blur(140px)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── Two Column Layout ── */}
      <div
        className="contact-grid"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "start",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* ── LEFT COLUMN ── */}
        <div ref={leftColRef}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.04)",
              borderRadius: 999,
              padding: "5px 14px",
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 11,
              fontWeight: 500,
              color: "rgba(255,255,255,0.35)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Get In Touch
          </div>

          <h2
            style={{
              fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(40px, 5vw, 72px)",
              color: "#FFFFFF",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              marginTop: 20,
              margin: "20px 0 0",
            }}
          >
            Let&apos;s Build
            <br />
            Something
            <br />
            <span style={{ color: "#5B3FE4" }}>Great.</span>
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 16,
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.65,
              marginTop: 20,
              margin: "20px 0 0",
              maxWidth: 380,
            }}
          >
            Tell us about your project. We will get back to you within 24 hours
            with a clear plan and honest pricing.
          </p>

          <div
            style={{
              marginTop: 48,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            {[
              { icon: <Mail size={16} color="rgba(255,255,255,0.4)" />, label: "Email us", value: "hello@kodeara.in" },
              { icon: <MessageCircle size={16} color="rgba(255,255,255,0.4)" />, label: "WhatsApp", value: "Chat with us directly" },
              { icon: <Clock size={16} color="rgba(255,255,255,0.4)" />, label: "Response time", value: "Within 24 hours" },
            ].map((info, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {info.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-body), Inter, sans-serif",
                      fontSize: 11,
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    {info.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-body), Inter, sans-serif",
                      fontSize: 14,
                      fontWeight: 500,
                      color: "rgba(255,255,255,0.8)",
                    }}
                  >
                    {info.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, display: "flex", gap: 12 }}>
            <a
              href="https://github.com/Samir720"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setGhHover(true)}
              onMouseLeave={() => setGhHover(false)}
              style={{
                width: 40,
                height: 40,
                background: ghHover ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
                border: ghHover ? "1px solid rgba(255,255,255,0.15)" : "1px solid rgba(255,255,255,0.06)",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease",
              }}
            >
              <GithubIcon size={16} color={ghHover ? "white" : "rgba(255,255,255,0.4)"} style={{ transition: "all 0.2s ease" }} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setIgHover(true)}
              onMouseLeave={() => setIgHover(false)}
              style={{
                width: 40,
                height: 40,
                background: igHover ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
                border: igHover ? "1px solid rgba(255,255,255,0.15)" : "1px solid rgba(255,255,255,0.06)",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease",
              }}
            >
              <InstagramIcon size={16} color={igHover ? "white" : "rgba(255,255,255,0.4)"} style={{ transition: "all 0.2s ease" }} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setLiHover(true)}
              onMouseLeave={() => setLiHover(false)}
              style={{
                width: 40,
                height: 40,
                background: liHover ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
                border: liHover ? "1px solid rgba(255,255,255,0.15)" : "1px solid rgba(255,255,255,0.06)",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease",
              }}
            >
              <LinkedinIcon size={16} color={liHover ? "white" : "rgba(255,255,255,0.4)"} style={{ transition: "all 0.2s ease" }} />
            </a>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div
          ref={rightColRef}
          style={{
            background: "#13161C",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 24,
            padding: "40px 36px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Subtle purple corner glow */}
          <div
            style={{
              position: "absolute",
              top: -60,
              right: -60,
              width: 200,
              height: 200,
              background: "#5B3FE4",
              opacity: 0.06,
              filter: "blur(60px)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />

          {!isSuccess ? (
            <form onSubmit={handleSubmit} style={{ position: "relative", zIndex: 1 }}>
              <h3
                style={{
                  fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  margin: "0 0 6px 0",
                }}
              >
                Start a Project
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body), Inter, sans-serif",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.35)",
                  margin: "0 0 32px 0",
                }}
              >
                Fill in the details below and we will reach out shortly.
              </p>

              {/* Field 1 — Name */}
              <div style={{ marginBottom: 20 }}>
                <label
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body), Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.4)",
                    marginBottom: 6,
                  }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Samir Patel"
                  className="kodeara-input"
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 10,
                    padding: "13px 16px",
                    fontFamily: "var(--font-body), Inter, sans-serif",
                    fontSize: 14,
                    color: "#FFFFFF",
                    outline: "none",
                    transition: "all 0.2s ease",
                  }}
                />
              </div>

              {/* Field 2 — Email */}
              <div style={{ marginBottom: 20 }}>
                <label
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body), Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.4)",
                    marginBottom: 6,
                  }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="hello@yourcompany.com"
                  className="kodeara-input"
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 10,
                    padding: "13px 16px",
                    fontFamily: "var(--font-body), Inter, sans-serif",
                    fontSize: 14,
                    color: "#FFFFFF",
                    outline: "none",
                    transition: "all 0.2s ease",
                  }}
                />
              </div>

              {/* Field 3 — Project Type */}
              <div style={{ marginBottom: 20 }}>
                <label
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body), Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.4)",
                    marginBottom: 6,
                  }}
                >
                  What do you need?
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {PROJECT_TYPES.map((type) => (
                    <div
                      key={type}
                      onClick={() => setProjectType(type)}
                      style={{
                        padding: "7px 16px",
                        borderRadius: 999,
                        fontFamily: "var(--font-body), Inter, sans-serif",
                        fontSize: 12,
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: projectType === type ? "rgba(91,63,228,0.15)" : "rgba(255,255,255,0.04)",
                        border: projectType === type ? "1px solid rgba(91,63,228,0.4)" : "1px solid rgba(255,255,255,0.08)",
                        color: projectType === type ? "#A78BFA" : "rgba(255,255,255,0.4)",
                      }}
                    >
                      {type}
                    </div>
                  ))}
                </div>
              </div>

              {/* Field 4 — Budget Range */}
              <div style={{ marginBottom: 20 }}>
                <label
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body), Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.4)",
                    marginBottom: 6,
                  }}
                >
                  Approximate Budget
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {BUDGET_RANGES.map((range) => (
                    <div
                      key={range}
                      onClick={() => setBudget(range)}
                      style={{
                        padding: "7px 16px",
                        borderRadius: 999,
                        fontFamily: "var(--font-body), Inter, sans-serif",
                        fontSize: 12,
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: budget === range ? "rgba(91,63,228,0.15)" : "rgba(255,255,255,0.04)",
                        border: budget === range ? "1px solid rgba(91,63,228,0.4)" : "1px solid rgba(255,255,255,0.08)",
                        color: budget === range ? "#A78BFA" : "rgba(255,255,255,0.4)",
                      }}
                    >
                      {range}
                    </div>
                  ))}
                </div>
              </div>

              {/* Field 5 — Message */}
              <div style={{ marginBottom: 20 }}>
                <label
                  style={{
                    display: "block",
                    fontFamily: "var(--font-body), Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.4)",
                    marginBottom: 6,
                  }}
                >
                  Tell us about your project
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="We want to build a..."
                  className="kodeara-input"
                  style={{
                    width: "100%",
                    resize: "none",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 10,
                    padding: "13px 16px",
                    fontFamily: "var(--font-body), Inter, sans-serif",
                    fontSize: 14,
                    color: "#FFFFFF",
                    outline: "none",
                    transition: "all 0.2s ease",
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                onMouseEnter={() => setBtnHover(true)}
                onMouseLeave={() => setBtnHover(false)}
                style={{
                  width: "100%",
                  background: btnHover && !isSubmitting ? "#4C35C4" : "#5B3FE4",
                  color: "#FFFFFF",
                  padding: "14px 24px",
                  borderRadius: 10,
                  fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                  fontSize: 14,
                  fontWeight: 700,
                  border: "none",
                  cursor: isSubmitting ? "not-allowed" : "pointer",
                  marginTop: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  opacity: isSubmitting ? 0.7 : 1,
                  transition: "background 0.2s ease",
                }}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                      <path d="M12 2a10 10 0 0 1 10 10" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <div style={{ transform: btnHover ? "translateX(4px)" : "translateX(0)", transition: "transform 0.2s ease", display: "flex" }}>
                      <ArrowRight size={14} />
                    </div>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                minHeight: 460,
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  background: "rgba(34,197,94,0.1)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CheckCircle2 size={28} color="#22c55e" />
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  marginTop: 20,
                  marginBottom: 0,
                }}
              >
                Message Sent!
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body), Inter, sans-serif",
                  fontSize: 15,
                  color: "rgba(255,255,255,0.45)",
                  marginTop: 8,
                  marginBottom: 0,
                }}
              >
                We will get back to you within 24 hours.
              </p>
              <button
                onClick={resetForm}
                style={{
                  background: "transparent",
                  color: "rgba(255,255,255,0.3)",
                  fontFamily: "var(--font-body), Inter, sans-serif",
                  fontSize: 13,
                  border: "none",
                  cursor: "pointer",
                  marginTop: 24,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.color = "rgba(255,255,255,0.6)")}
                onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.color = "rgba(255,255,255,0.3)")}
              >
                Send another message
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Footer Strip ── */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.04)",
          marginTop: 100,
          paddingTop: 40,
          maxWidth: 1100,
          marginLeft: "auto",
          marginRight: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div className="footer-flex" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {/* Left */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <StarIcon size={16} color="white" style={{ opacity: 0.3 }} />
            <span
              style={{
                fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                color: "rgba(255,255,255,0.3)",
              }}
            >
              Kodeara
            </span>
          </div>

          {/* Center */}
          <div
            style={{
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontSize: 12,
              color: "rgba(255,255,255,0.15)",
            }}
          >
            © 2025 Kodeara. All rights reserved.
          </div>

          {/* Right */}
          <div style={{ display: "flex", gap: 20 }}>
            <a
              href="#"
              onMouseEnter={() => setPrivHover(true)}
              onMouseLeave={() => setPrivHover(false)}
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 12,
                color: privHover ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
            >
              Privacy
            </a>
            <a
              href="#"
              onMouseEnter={() => setTermsHover(true)}
              onMouseLeave={() => setTermsHover(false)}
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 12,
                color: termsHover ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
            >
              Terms
            </a>
            <a
              href="#"
              onMouseEnter={() => setFootIgHover(true)}
              onMouseLeave={() => setFootIgHover(false)}
              style={{
                fontFamily: "var(--font-body), Inter, sans-serif",
                fontSize: 12,
                color: footIgHover ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
