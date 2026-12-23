import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, graph } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import Hero from "@/components/home/Hero";
import ServiceGroups from "@/components/home/ServiceGroups";
import Products from "@/components/home/Products";
import Process from "@/components/home/Process";
import Work from "@/components/home/Work";
import TeamTeaser from "@/components/home/TeamTeaser";
import FaqSection, { HOME_FAQS } from "@/components/home/FaqSection";
import Contact from "@/components/home/Contact";
import Statement from "@/components/home/Statement";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Kodeara — AI and software systems for growing businesses",
    description:
      "Technology company in Gujarat building websites, software and AI automation — plus our own AI calling agent and WhatsApp automation products.",
    path: "/",
    eyebrow: "Technology studio · Gujarat, India",
    keywords: [
      "website development company in Gujarat",
      "software development company Gujarat",
      "AI automation agency India",
      "AI calling agent for business India",
      "WhatsApp automation for business",
    ],
  }),
  // The root layout appends "· Kodeara"; the home page is the brand itself.
  title: {
    absolute: "Kodeara — AI and software systems for growing businesses",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph(faqSchema(HOME_FAQS))} />

      <Hero />
      <Statement />
      <ServiceGroups />
      <Products />
      <Process />
      <Work />
      <TeamTeaser />
      <FaqSection />
      <Contact />
    </>
  );
}
