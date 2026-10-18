"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { TeamMember } from "@/constants/team";

// ─── Inline SVG Icons (no lucide) ────────────────────────────────────────────

function IconLinkedin() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function IconGithub() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  return name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

// ─── SocialLink ──────────────────────────────────────────────────────────────
// Style mirrors the existing SocialButton in the original TeamCard:
// base bg #F5F4EF, border #E0DED6, hover fills with brand colour.

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 32,
        height: 32,
        borderRadius: 8,
        border: `1px solid ${hovered ? "#5B3FE4" : "#E0DED6"}`,
        background: hovered ? "#ECE8FD" : "#F5F4EF",
        color: hovered ? "#5B3FE4" : "#6B6A65",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background 0.2s ease, border-color 0.2s ease, color 0.2s ease",
        textDecoration: "none",
        outline: "none",
        flexShrink: 0,
      }}
    >
      {children}
    </a>
  );
}

// ─── TeamCard ────────────────────────────────────────────────────────────────

export interface TeamCardProps {
  member: TeamMember;
  index: number;
}

export default function TeamCard({ member, index }: TeamCardProps) {
  const photoInnerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const initials = getInitials(member.name);
  const hasLinks =
    member.links &&
    (member.links.linkedin || member.links.github || member.links.instagram);

  const handleMouseEnter = () => {
    setHovered(true);
    if (photoInnerRef.current) photoInnerRef.current.style.transform = "scale(1.03)";
  };
  const handleMouseLeave = () => {
    setHovered(false);
    
    if (photoInnerRef.current) photoInnerRef.current.style.transform = "scale(1)";
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
      style={{ listStyle: "none" }}
    >
      <div
        role="article"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ display: "flex", flexDirection: "column", outline: "none" }}
      >
        {/* ── Portrait photo area ─────────────────────────────────── */}
        <div
          style={{
            position: "relative",
            aspectRatio: "4 / 5",
            borderRadius: 24,
            overflow: "hidden",
            // Border matches the site-wide border token #E0DED6, goes primary on hover
            border: `1px solid ${hovered ? "#5B3FE4" : "#E0DED6"}`,
            transition: "border-color 0.25s ease-out",
            background: "#ECE8FD",          // site accent tint
          }}
        >
          {/* Inner zoom wrapper */}
          <div
            ref={photoInnerRef}
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "center",
              transition: "transform 0.28s ease-out",
            }}
          >
            {member.image ? (
              <Image
                src={member.image}
                alt={`${member.name}, ${member.role} at Kodeara`}
                fill
                style={{ objectFit: "cover", objectPosition: "center 20%" }}
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
              />
            ) : (
              /* Initials placeholder */
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#ECE8FD",
                }}
                aria-label={`${member.name} avatar placeholder`}
              >
                <span
                  style={{
                    fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
                    fontWeight: 800,
                    fontSize: "clamp(40px, 8vw, 64px)",
                    letterSpacing: "-0.02em",
                    // Initials use the same gradient as heading accent line
                    color: "transparent",
                    background: "linear-gradient(135deg, #0d0f12 0%, #5B3FE4 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    userSelect: "none",
                  }}
                >
                  {initials}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ── Info below photo ──────────────────────────────────────── */}
        <div style={{ marginTop: 16, paddingLeft: 2 }}>
          {/* Name — same color/font as card names across the site */}
          <div
            style={{
              fontFamily: "var(--font-heading), 'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 20,
              // Mirrors card name color transition in existing TeamCard
              color: hovered ? "#5B3FE4" : "#0d0f12",
              transition: "color 0.25s ease-out",
              letterSpacing: "-0.01em",
              lineHeight: 1.2,
            }}
          >
            {member.name}
          </div>

          {/* Role — same muted style as role text in original card */}
          <div
            style={{
              fontFamily: "var(--font-body), Inter, sans-serif",
              fontWeight: 500,
              fontSize: 13,
              color: "#6B6A65",          // site-wide muted text token
              marginTop: 4,
              lineHeight: 1.4,
            }}
          >
            {member.role}
          </div>

          {/* Social icon row — only when links exist */}
          {hasLinks && (
            <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
              {member.links?.linkedin && (
                <SocialLink href={member.links.linkedin} label={`${member.name} on LinkedIn`}>
                  <IconLinkedin />
                </SocialLink>
              )}
              {member.links?.github && (
                <SocialLink href={member.links.github} label={`${member.name} on GitHub`}>
                  <IconGithub />
                </SocialLink>
              )}
              {member.links?.instagram && (
                <SocialLink href={member.links.instagram} label={`${member.name} on Instagram`}>
                  <IconInstagram />
                </SocialLink>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.li>
  );
}
