import type { Metadata } from "next";
import AgentHero from "@/components/agent/AgentHero";
import CallDemo from "@/components/agent/CallDemo";
import Features from "@/components/agent/Features";
import Pricing from "@/components/agent/Pricing";
import Faq from "@/components/agent/Faq";
import AgentCta from "@/components/agent/AgentCta";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "AI calling agent",
  description:
    "An AI calling agent that answers in Hindi or English, books the appointment and sends the summary to WhatsApp. Built around your business by Kodeara.",
  alternates: {
    canonical: "/ai-calling-agent",
  },
  openGraph: {
    title: "Kodeara — AI calling agent",
    description:
      "An AI caller that answers in Hindi or English, books the slot and sends the summary to your WhatsApp.",
    url: "https://kodeara.in/ai-calling-agent",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Kodeara — AI calling agent.",
      },
    ],
  },
};

export default function AiCallingAgentPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Kodeara AI calling agent",
            serviceType: "AI voice agent",
            provider: { "@type": "Organization", name: "Kodeara" },
            areaServed: "IN",
            description:
              "An AI calling agent that answers inbound calls, makes outbound follow-ups, qualifies enquiries and writes the outcome to your CRM and calendar.",
            url: "https://kodeara.in/ai-calling-agent",
          }),
        }}
      />
      <AgentHero />
      <CallDemo />
      <Features />
      <Pricing />
      <Faq />
      <AgentCta />
      <Footer />
    </main>
  );
}
