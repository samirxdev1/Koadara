"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  initials: string;
  avatarBg: string;
  avatarColor: string;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  skills: string[];
  social: {
    github: string;
    instagram: string;
    linkedin: string;
    twitter: string;
  };
  location: string;
  available: boolean;
}

interface TeamCardProps {
  member: TeamMember;
}

interface SocialButtonProps {
  href: string;
  hoverBg: string;
  hoverBorder: string;
  children: React.ReactNode;
}

/* ── Inline SVG Icons — no lucide dependency ── */

function IconGithub() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconLinkedin() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function IconTwitterX() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function IconMapPin() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconArrowUpRight() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

/* ── Social Button ── */

function SocialButton({ href, hoverBg, hoverBorder, children }: SocialButtonProps) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);

  const handleEnter = () => {
    if (btnRef.current) {
      btnRef.current.style.background = hoverBg;
      btnRef.current.style.borderColor = hoverBorder;
      const svg = btnRef.current.querySelector("svg");
      if (svg) svg.style.color = "#FFFFFF";
    }
    if (iconRef.current) {
      gsap.to(iconRef.current, { scale: 1.2, duration: 0.15, ease: "power2.out" });
    }
  };

  const handleLeave = () => {
    if (btnRef.current) {
      btnRef.current.style.background = "#F5F4EF";
      btnRef.current.style.borderColor = "#E0DED6";
      const svg = btnRef.current.querySelector("svg");
      if (svg) svg.style.color = "#6B6A65";
    }
    if (iconRef.current) {
      gsap.to(iconRef.current, { scale: 1, duration: 0.2, ease: "elastic.out(1, 0.5)" });
    }
  };

  return (
    <a
      ref={btnRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        width: 32,
        height: 32,
        background: "#F5F4EF",
        border: "1px solid #E0DED6",
        borderRadius: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background 0.2s ease, border-color 0.2s ease",
        textDecoration: "none",
        flexShrink: 0,
        color: "#6B6A65",
      }}
    >
      <span
        ref={iconRef}
        style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        {children}
      </span>
    </a>
  );
}

/* ── Main TeamCard ── */

export default function TeamCard({ member }: TeamCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rawX = (e.clientX - centerX) / 20;
    const rawY = (e.clientY - centerY) / 20;
    const moveX = Math.max(-8, Math.min(8, rawX));
    const moveY = Math.max(-8, Math.min(8, rawY));
    gsap.to(cardRef.current, { x: moveX, y: moveY - 6, duration: 0.4, ease: "power2.out" });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (imageRef.current)
      gsap.to(imageRef.current, { scale: 1.04, duration: 0.4, ease: "power2.out" });
    if (overlayRef.current)
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.3, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current)
      gsap.to(cardRef.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
    if (imageRef.current)
      gsap.to(imageRef.current, { scale: 1, duration: 0.4, ease: "power2.out" });
    if (overlayRef.current)
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.3, ease: "power2.out" });
  };

  const visibleSkills = member.skills.slice(0, 3);
  const extraSkills = member.skills.length - 3;
  const overlayGradient = `linear-gradient(to top, ${member.avatarBg}, transparent)`;

  return (
    <div
      ref={cardRef}
      className="team-card"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        background: "#FFFFFF",
        border: "1px solid #E0DED6",
        borderRadius: 24,
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
        boxShadow: isHovered
          ? "0 24px 64px rgba(0,0,0,0.08)"
          : "0 2px 8px rgba(0,0,0,0.04)",
        transition: "box-shadow 0.3s ease, border-color 0.3s ease",
      }}
    >
      {/* ── TOP: Image / Avatar ── */}
      <div
        style={{
          height: 220,
          position: "relative",
          overflow: "hidden",
          background: member.avatarBg,
        }}
      >
        {/* Radial light */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.5) 0%, transparent 60%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        {/* Photo OR initials avatar */}
        {member.image ? (
          <div
            ref={imageRef}
            style={{ position: "absolute", inset: 0, transformOrigin: "center" }}
          >
            <Image src={member.image} alt={member.name} fill style={{ objectFit: "cover" }} />
          </div>
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: member.avatarBg,
                border: "2px solid rgba(255,255,255,0.8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-heading),'Space Grotesk',sans-serif",
                fontSize: 28,
                fontWeight: 800,
                color: member.avatarColor,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              }}
            >
              {member.initials}
            </div>
          </div>
        )}

        {/* Role badge — top right */}
        <div
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            background: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.6)",
            borderRadius: 999,
            padding: "5px 12px",
            fontFamily: "var(--font-body),Inter,sans-serif",
            fontSize: 11,
            fontWeight: 600,
            color: member.badgeColor,
            zIndex: 3,
          }}
        >
          {member.badge}
        </div>

        {/* Availability — bottom left */}
        <div
          style={{
            position: "absolute",
            bottom: 14,
            left: 14,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(8px)",
            borderRadius: 999,
            padding: "4px 10px",
            zIndex: 3,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: member.available ? "#22c55e" : "#A8A8A0",
              display: "inline-block",
              animation: member.available ? "teamPulse 1.8s ease-in-out infinite" : "none",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-body),Inter,sans-serif",
              fontSize: 11,
              fontWeight: 500,
              color: member.available ? "#16A34A" : "#A8A8A0",
            }}
          >
            {member.available ? "Available" : "Occupied"}
          </span>
        </div>

        {/* Hover gradient overlay */}
        <div
          ref={overlayRef}
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: 60,
            background: overlayGradient,
            opacity: 0,
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      </div>

      {/* ── BODY ── */}
      <div style={{ padding: 24 }}>

        {/* Name */}
        <h3
          style={{
            fontFamily: "var(--font-heading),'Space Grotesk',sans-serif",
            fontSize: 20,
            fontWeight: 700,
            color: "#0d0f12",
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          {member.name}
        </h3>

        {/* Role */}
        <p
          style={{
            fontFamily: "var(--font-body),Inter,sans-serif",
            fontSize: 13,
            fontWeight: 500,
            color: "#6B6A65",
            marginTop: 4,
            marginBottom: 0,
          }}
        >
          {member.role}
        </p>

        {/* Location */}
        <div
          style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6, color: "#A8A8A0" }}
        >
          <IconMapPin />
          <span
            style={{
              fontFamily: "var(--font-body),Inter,sans-serif",
              fontSize: 12,
              color: "#A8A8A0",
            }}
          >
            {member.location}
          </span>
        </div>

        {/* Divider */}
        <div style={{ margin: "16px 0", height: 1, background: "#F5F4EF" }} />

        {/* Bio */}
        <p
          style={{
            fontFamily: "var(--font-body),Inter,sans-serif",
            fontSize: 13,
            color: "#6B6A65",
            lineHeight: 1.65,
            margin: 0,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {member.bio}
        </p>

        {/* Skills */}
        <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {visibleSkills.map((skill) => (
            <span
              key={skill}
              style={{
                background: "#F5F4EF",
                border: "1px solid #E0DED6",
                borderRadius: 999,
                padding: "4px 10px",
                fontFamily: "var(--font-body),Inter,sans-serif",
                fontSize: 11,
                fontWeight: 500,
                color: "#6B6A65",
              }}
            >
              {skill}
            </span>
          ))}
          {extraSkills > 0 && (
            <span
              style={{
                background: "#F5F4EF",
                border: "1px solid #E0DED6",
                borderRadius: 999,
                padding: "4px 10px",
                fontFamily: "var(--font-body),Inter,sans-serif",
                fontSize: 11,
                fontWeight: 500,
                color: "#A8A8A0",
              }}
            >
              +{extraSkills} more
            </span>
          )}
        </div>

        {/* ── Social + View Profile ── */}
        <div
          style={{
            marginTop: 20,
            paddingTop: 16,
            borderTop: "1px solid #F5F4EF",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            {member.social.github && (
              <SocialButton href={member.social.github} hoverBg="#0d0f12" hoverBorder="#0d0f12">
                <IconGithub />
              </SocialButton>
            )}
            {member.social.instagram && (
              <SocialButton href={member.social.instagram} hoverBg="#E1306C" hoverBorder="#E1306C">
                <IconInstagram />
              </SocialButton>
            )}
            {member.social.linkedin && (
              <SocialButton href={member.social.linkedin} hoverBg="#0A66C2" hoverBorder="#0A66C2">
                <IconLinkedin />
              </SocialButton>
            )}
            {member.social.twitter && (
              <SocialButton href={member.social.twitter} hoverBg="#000000" hoverBorder="#000000">
                <IconTwitterX />
              </SocialButton>
            )}
          </div>

          <a
            href="#"
            onMouseEnter={(e) => { e.currentTarget.style.color = "#0d0f12"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#A8A8A0"; }}
            style={{
              fontFamily: "var(--font-body),Inter,sans-serif",
              fontSize: 12,
              fontWeight: 500,
              color: "#A8A8A0",
              display: "flex",
              alignItems: "center",
              gap: 4,
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
          >
            View Profile
            <IconArrowUpRight />
          </a>
        </div>
      </div>
    </div>
  );
}