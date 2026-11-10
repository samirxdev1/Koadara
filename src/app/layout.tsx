import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
  display: "swap",
});

const SITE_URL = "https://kodeara.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kodeara — AI product studio",
    template: "%s · Kodeara",
  },
  description:
    "Kodeara is an AI product studio. We design and build AI calling agents, SaaS platforms and the interfaces around them — from first sketch to production.",
  keywords: [
    "AI calling agent",
    "AI voice agent",
    "AI product studio",
    "SaaS development",
    "product engineering",
    "Kodeara",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Kodeara — AI product studio",
    description:
      "We design and build AI calling agents, SaaS platforms and the interfaces around them.",
    url: SITE_URL,
    siteName: "Kodeara",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Kodeara — AI products, built to run your business.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodeara — AI product studio",
    description:
      "We design and build AI calling agents, SaaS platforms and the interfaces around them.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f1f0ea",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        <Navbar />
        {children}
        {process.env.VERCEL ? <Analytics /> : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Kodeara",
              url: SITE_URL,
              email: "hello@kodeara.in",
              description:
                "AI product studio building AI calling agents, SaaS platforms and product interfaces.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Vadodara",
                addressRegion: "Gujarat",
                addressCountry: "IN",
              },
              sameAs: [
                "https://x.com/kodeara_in",
                "https://github.com/kodeara",
                "https://www.instagram.com/kodeara/",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
