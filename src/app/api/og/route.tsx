import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const runtime = "nodejs";

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><path d="M12 2L12.5 9.5L20 10L12.5 10.5L12 18L11.5 10.5L4 10L11.5 9.5L12 2Z" fill="#4059e7"/></svg>`;
const MARK_SRC = `data:image/svg+xml,${encodeURIComponent(MARK_SVG)}`;

/**
 * Generated Open Graph card. `/api/og?t=<title>&e=<eyebrow>` — used by the
 * Metadata API on every page so each share preview is page-specific.
 */
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("t") ?? site.tagline).slice(0, 120);
  const eyebrow = (searchParams.get("e") ?? site.name).slice(0, 48);
  const titleSize = title.length > 72 ? 50 : title.length > 46 ? 60 : 70;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F1F0EA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* blueprint column rules */}
        <div style={{ position: "absolute", inset: 0, display: "flex" }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                borderLeft: "1px solid rgba(16,18,24,0.07)",
              }}
            />
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MARK_SRC} width={34} height={34} alt="" />
            <div
              style={{
                display: "flex",
                fontSize: "21px",
                letterSpacing: "5px",
                textTransform: "uppercase",
                color: "#101218",
                fontWeight: 600,
              }}
            >
              {eyebrow}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              letterSpacing: "1px",
              color: "#5c5f6b",
            }}
          >
            {site.domain}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: `${titleSize}px`,
            lineHeight: 1.05,
            letterSpacing: "-1.6px",
            color: "#101218",
            fontWeight: 600,
            maxWidth: "960px",
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              width: "56px",
              height: "6px",
              background: "#4059e7",
              borderRadius: "3px",
            }}
          />
          <div style={{ display: "flex", fontSize: "22px", color: "#5c5f6b" }}>
            {site.tagline}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
