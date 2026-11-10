import type { Metadata } from "next";
import AgentHero from "@/components/agent/AgentHero";
import CallDemo from "@/components/agent/CallDemo";
import Features from "@/components/agent/Features";
import HowItWorks from "@/components/agent/HowItWorks";
import Integrations from "@/components/agent/Integrations";
import Pricing from "@/components/agent/Pricing";
import Faq from "@/components/agent/Faq";
import AgentCta from "@/components/agent/AgentCta";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "AI Calling Agent",
  description:
    "A custom AI calling agent that answers every call, qualifies leads and writes the outcome back to your CRM. Built and tuned by Kodeara — live in 14 days.",
  alternates: {
    canonical: "/ai-calling-agent",
  },
  openGraph: {
    title: "Kodeara Voice — custom AI calling agent",
    description:
      "Every call answered. Every lead qualified. A custom voice agent built on your knowledge, calendar and CRM.",
    url: "https://kodeara.in/ai-calling-agent",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Kodeara Voice — a custom AI calling agent.",
      },
    ],
  },
};

export default function AiCallingAgentPage() {
  return (
    <main id="top" className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Kodeara Voice — custom AI calling agent",
            serviceType: "AI voice agent",
            provider: { "@type": "Organization", name: "Kodeara" },
            areaServed: "Worldwide",
            description:
              "A custom AI calling agent that answers inbound calls, makes outbound follow-ups, qualifies leads and syncs outcomes to your CRM and calendar.",
            url: "https://kodeara.in/ai-calling-agent",
          }),
        }}
      />
      <AgentHero />
      <CallDemo />
      <Features />
      <HowItWorks />
      <Integrations />
      <Pricing />
      <Faq />
      <AgentCta />
      <Footer />
    </main>
  );
}
