import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Inline SVG icon set — no icon library.
 *
 * Every icon is a 24×24 stroked glyph that inherits `currentColor`, so it
 * picks up text colour and passes contrast automatically. Decorative icons
 * are hidden from assistive tech; pass `title` when an icon carries meaning
 * on its own.
 */
export type IconProps = {
  size?: number;
  className?: string;
  strokeWidth?: number;
  title?: string;
};

function Icon({
  size = 20,
  className,
  strokeWidth = 1.6,
  title,
  filled = false,
  children,
}: IconProps & { filled?: boolean; children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={filled ? undefined : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ arrows */
export const ArrowRight = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </Icon>
);

export const ArrowLeft = (p: IconProps) => (
  <Icon {...p}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </Icon>
);

export const ArrowUpRight = (p: IconProps) => (
  <Icon {...p}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Icon>
);

export const ArrowDown = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 5v14" />
    <path d="m6 13 6 6 6-6" />
  </Icon>
);

export const ChevronDown = (p: IconProps) => (
  <Icon {...p}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
);

export const ChevronRight = (p: IconProps) => (
  <Icon {...p}>
    <path d="m9 6 6 6-6 6" />
  </Icon>
);

/* --------------------------------------------------------------------- UI */
export const Menu = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 6h18" />
    <path d="M3 12h18" />
    <path d="M3 18h18" />
  </Icon>
);

export const Close = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 6 18 18" />
    <path d="M18 6 6 18" />
  </Icon>
);

export const Plus = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </Icon>
);

export const Minus = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 12h14" />
  </Icon>
);

export const Check = (p: IconProps) => (
  <Icon {...p}>
    <path d="m4 12.5 5 5L20 6.5" />
  </Icon>
);

export const ExternalLink = (p: IconProps) => (
  <Icon {...p}>
    <path d="M14 4h6v6" />
    <path d="M20 4 10.5 13.5" />
    <path d="M18 14v5a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 19V8.8A1.8 1.8 0 0 1 5.8 7H10" />
  </Icon>
);

/** The brand mark, as an icon. */
export const Star = (p: IconProps) => (
  <Icon {...p} filled>
    <path d="M12 2l.5 7.5L20 10l-7.5.5L12 18l-.5-7.5L4 10l7.5-.5L12 2Z" />
  </Icon>
);

export const Sparkle = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3.5 13.4 9 19 10.5 13.4 12 12 17.5 10.6 12 5 10.5 10.6 9 12 3.5Z" />
    <path d="M18.5 16.5 19 18.5 21 19l-2 .5-.5 2-.5-2L16 19l2-.5.5-2Z" />
  </Icon>
);

export const Search = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Icon>
);

export const Play = (p: IconProps) => (
  <Icon {...p} filled>
    <path d="M8 5.2v13.6L19 12 8 5.2Z" />
  </Icon>
);

export const Download = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3v11" />
    <path d="m7.5 10 4.5 4.5L16.5 10" />
    <path d="M4 20h16" />
  </Icon>
);

export const Rotate = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20 11.5a8 8 0 1 0-2.6 6.2" />
    <path d="M20 5v5h-5" />
  </Icon>
);

/* ---------------------------------------------------------------- contact */
export const Mail = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7.5 8 5.5 8-5.5" />
  </Icon>
);

export const Phone = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 3h3l1.8 4.6-2.2 1.4a12.4 12.4 0 0 0 6.4 6.4l1.4-2.2L20 15v3a2.5 2.5 0 0 1-2.7 2.5A16.4 16.4 0 0 1 2.5 5.7 2.5 2.5 0 0 1 5 3Z" />
  </Icon>
);

export const Whatsapp = (p: IconProps) => (
  <Icon {...p} filled>
    <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.26-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.25 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.16 0-.43.06-.65.31-.23.24-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.65 4.2 3.71.59.25 1.04.4 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28Z" />
  </Icon>
);

export const MapPin = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </Icon>
);

export const Globe = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3.5 9h17M3.5 15h17" />
    <path d="M12 3c-2.4 2.4-3.6 5.4-3.6 9s1.2 6.6 3.6 9c2.4-2.4 3.6-5.4 3.6-9S14.4 5.4 12 3Z" />
  </Icon>
);

export const Clock = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5.2l3.2 2" />
  </Icon>
);

export const Calendar = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
    <path d="M3.5 10h17" />
    <path d="M8 3v4M16 3v4" />
  </Icon>
);

/* ------------------------------------------------------------------- tech */
export const Code = (p: IconProps) => (
  <Icon {...p}>
    <path d="m9 8-4 4 4 4" />
    <path d="m15 8 4 4-4 4" />
  </Icon>
);

export const Terminal = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="m7 10 2.5 2.5L7 15" />
    <path d="M12.5 15H17" />
  </Icon>
);

export const Layers = (p: IconProps) => (
  <Icon {...p}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5" />
  </Icon>
);

export const Cpu = (p: IconProps) => (
  <Icon {...p}>
    <rect x="5" y="5" width="14" height="14" rx="3" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="1.4" />
    <path d="M9 2.5v2.5M15 2.5v2.5M9 19v2.5M15 19v2.5M2.5 9H5M2.5 15H5M19 9h2.5M19 15h2.5" />
  </Icon>
);

export const Bot = (p: IconProps) => (
  <Icon {...p}>
    <rect x="4" y="8" width="16" height="11" rx="3.2" />
    <path d="M12 8V5.6" />
    <circle cx="12" cy="4" r="1.5" />
    <path d="M9.2 13h.02M14.8 13h.02" strokeWidth={2.2} />
    <path d="M9.6 16h4.8" />
  </Icon>
);

export const Workflow = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="3.5" width="6.5" height="6.5" rx="2" />
    <rect x="14.5" y="14" width="6.5" height="6.5" rx="2" />
    <path d="M9.5 6.75h4A3.5 3.5 0 0 1 17 10.25V14" />
  </Icon>
);

export const Database = (p: IconProps) => (
  <Icon {...p}>
    <ellipse cx="12" cy="6" rx="7.5" ry="3" />
    <path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
    <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
  </Icon>
);

export const Shield = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3 5 6v6c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6l-7-3Z" />
    <path d="m9 12 2.2 2.2L15.5 9.8" />
  </Icon>
);

export const Bolt = (p: IconProps) => (
  <Icon {...p} filled>
    <path d="M13.2 2 5 13.2h5.6L10.8 22 19 10.8h-5.6L13.2 2Z" />
  </Icon>
);

export const Gauge = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20 18a8 8 0 1 0-16 0" />
    <path d="m12 18 4.2-5" />
    <circle cx="12" cy="18" r="1.1" />
  </Icon>
);

export const GitBranch = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="6.5" cy="6" r="2.5" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="17.5" cy="9" r="2.5" />
    <path d="M6.5 8.5v7" />
    <path d="M15.4 10.7A4.2 4.2 0 0 0 11 8.5H9" />
  </Icon>
);

export const TrendingUp = (p: IconProps) => (
  <Icon {...p}>
    <path d="m4 16.5 5.5-5.5 4 4L20.5 7" />
    <path d="M15 7h5.5v5.5" />
  </Icon>
);

export const Messages = (p: IconProps) => (
  <Icon {...p}>
    <path d="M20.5 12c0 4.1-3.6 7.4-8.1 7.4-1 0-2-.18-2.9-.5L5 20.5l1.3-3.2A7.3 7.3 0 0 1 4.3 12c0-4.1 3.6-7.4 8.1-7.4s8.1 3.3 8.1 7.4Z" />
  </Icon>
);

export const Bell = (p: IconProps) => (
  <Icon {...p}>
    <path d="M18 9.5a6 6 0 1 0-12 0c0 5-2.2 6.2-2.2 6.2h16.4S18 14.5 18 9.5Z" />
    <path d="M10.3 19a2 2 0 0 0 3.4 0" />
  </Icon>
);

export const Users = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20a6 6 0 0 1 12 0" />
    <path d="M16 5.4a3.2 3.2 0 0 1 0 5.2" />
    <path d="M17.6 14.6A6 6 0 0 1 21 20" />
  </Icon>
);

/* ---------------------------------------------------------------- creative */
export const Pen = (p: IconProps) => (
  <Icon {...p}>
    <path d="m14.8 4.2 5 5L8.6 20.4H3.6v-5L14.8 4.2Z" />
    <path d="m13 6 5 5" />
  </Icon>
);

export const Film = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="M3 9h18M3 15h18M8 4v16M16 4v16" />
  </Icon>
);

export const Share = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="6" cy="12" r="2.5" />
    <circle cx="17" cy="5.5" r="2.5" />
    <circle cx="17" cy="18.5" r="2.5" />
    <path d="m8.3 10.8 6.4-3.8M8.3 13.2l6.4 3.8" />
  </Icon>
);

export const Palette = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 21a9 9 0 1 1 9-9c0 2-1.6 3.3-3.5 3.3h-1.2a1.8 1.8 0 0 0-1.4 2.9A2 2 0 0 1 12 21Z" />
    <circle cx="8" cy="10.5" r="1" />
    <circle cx="12" cy="7.8" r="1" />
    <circle cx="16" cy="10.5" r="1" />
  </Icon>
);

export const ImageIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <circle cx="8.5" cy="9.5" r="1.6" />
    <path d="m4 17.5 4.5-4.5 3.5 3.5L16 12l4 4" />
  </Icon>
);

/* ------------------------------------------------------------------ social */
export const Github = (p: IconProps) => (
  <Icon {...p} filled>
    <path d="M12 .5C5.73.5.9 5.33.9 11.6c0 4.9 3.17 9.06 7.56 10.53.55.1.75-.24.75-.53v-1.86c-3.08.67-3.73-1.48-3.73-1.48-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.68.08-.68 1.11.08 1.7 1.14 1.7 1.14.98 1.68 2.57 1.2 3.2.92.1-.72.38-1.2.7-1.48-2.46-.28-5.05-1.23-5.05-5.48 0-1.21.43-2.2 1.14-2.98-.11-.28-.5-1.4.11-2.92 0 0 .93-.3 3.05 1.14a10.5 10.5 0 0 1 5.56 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.52.22 2.64.11 2.92.71.78 1.14 1.77 1.14 2.98 0 4.26-2.6 5.19-5.07 5.47.4.34.75 1.02.75 2.06v3.05c0 .29.2.64.76.53A11.1 11.1 0 0 0 23.1 11.6C23.1 5.33 18.27.5 12 .5Z" />
  </Icon>
);

export const Linkedin = (p: IconProps) => (
  <Icon {...p} filled>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.83v1.64h.06c.53-1 1.84-2.06 3.78-2.06 4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.4c0-1.29-.03-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21h-4V9Z" />
  </Icon>
);

export const Instagram = (p: IconProps) => (
  <Icon {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.9" r="1" fill="currentColor" stroke="none" />
  </Icon>
);

export const XTwitter = (p: IconProps) => (
  <Icon {...p} filled>
    <path d="M17.53 3h3.17l-6.93 7.92L22 21h-6.3l-4.94-6.06L5.1 21H1.92l7.4-8.46L1.5 3h6.46l4.46 5.5L17.53 3Zm-1.11 16.1h1.76L7.67 4.8H5.78l10.64 14.3Z" />
  </Icon>
);
