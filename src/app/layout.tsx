import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"; // Keep this import
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const inter = Inter({ subsets: ["latin"], variable: '--font-body' });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: '--font-heading' });

export const metadata: Metadata = {
  title: "Kodeara",
  description: "Tech company website for Kodeara",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-body`}>
        <Navbar />
        {children}
        {/* Add the Analytics component here */}
        <Analytics /> 
      </body>
    </html>
  );
}
