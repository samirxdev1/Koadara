"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export type ToastType = "success" | "error" | "loading"

interface ToastProps {
  message: string
  type: ToastType
  visible: boolean
  onClose: () => void
}

export default function Toast({ message, type, visible, onClose }: ToastProps) {
  const toastRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()

  const config = {
    success: {
      bg: "#FFFFFF",
      border: "#E0DED6",
      iconBg: "#F0FDF4",
      iconBorder: "#BBF7D0",
      iconColor: "#16A34A",
      textColor: "#0d0f12",
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ),
    },
    error: {
      bg: "#FFFFFF",
      border: "#FECACA",
      iconBg: "#FEF2F2",
      iconBorder: "#FECACA",
      iconColor: "#DC2626",
      textColor: "#0d0f12",
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      ),
    },
    loading: {
      bg: "#FFFFFF",
      border: "#E0DED6",
      iconBg: "#F5F4EF",
      iconBorder: "#E0DED6",
      iconColor: "#6B6A65",
      textColor: "#0d0f12",
      icon: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path d="M21 12a9 9 0 11-6.219-8.56" />
        </svg>
      ),
    },
  }

  const c = config[type]

  useEffect(() => {
    if (!toastRef.current) return

    if (visible) {
      // Clear any existing timer
      if (timerRef.current) clearTimeout(timerRef.current)

      // Animate IN
      gsap.fromTo(
        toastRef.current,
        { y: 80, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)" }
      )

      // Loading toast stays until replaced — don't auto-dismiss
      if (type !== "loading") {
        timerRef.current = setTimeout(
          () => { handleClose() },
          type === "success" ? 4000 : 5000
        )
      }
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, type])

  const handleClose = () => {
    if (!toastRef.current) return
    gsap.to(toastRef.current, {
      y: 60,
      opacity: 0,
      scale: 0.95,
      duration: 0.35,
      ease: "power2.in",
      onComplete: onClose,
    })
  }

  if (!visible) return null

  return (
    <div
      ref={toastRef}
      style={{
        position: "fixed",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: c.bg,
        border: `1px solid ${c.border}`,
        borderRadius: 14,
        padding: "12px 16px",
        boxShadow: "0 8px 40px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
        minWidth: 280,
        maxWidth: 420,
        pointerEvents: "all",
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: c.iconBg,
          border: `1px solid ${c.iconBorder}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: c.iconColor,
          flexShrink: 0,
          animation: type === "loading" ? "toastSpin 1s linear infinite" : "none",
        }}
      >
        {c.icon}
      </div>

      {/* Message */}
      <span
        style={{
          fontFamily: "var(--font-body), Inter, sans-serif",
          fontSize: 14,
          fontWeight: 500,
          color: c.textColor,
          flex: 1,
          lineHeight: 1.4,
        }}
      >
        {message}
      </span>

      {/* Close button (not shown on loading) */}
      {type !== "loading" && (
        <button
          onClick={handleClose}
          style={{
            width: 24,
            height: 24,
            borderRadius: 6,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#A8A8A0",
            flexShrink: 0,
            padding: 0,
            transition: "color 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#0d0f12"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "#A8A8A0"
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  )
}
