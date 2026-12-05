import Link from "next/link";
import { CTA } from "@/config/site";
import FaqList from "@/components/ui/FaqList";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";

/** Shared across the home page and the FAQPage JSON-LD in app/page.tsx. */
export const HOME_FAQS = [
  {
    q: "What does Kodeara actually do?",
    a: "We are a technology company. We build websites, custom software and AI automation systems, and we run two of our own products: an AI calling agent and WhatsApp automation. Graphic design, video and social media are offered as support around that work.",
  },
  {
    q: "Are you a design agency that also codes?",
    a: "No — the other way round. Our core is software and AI engineering. Design and content exist to make the systems we build look and read as well as they work, not as the main product.",
  },
  {
    q: "Where is Kodeara based?",
    a: "In Godhra, Gujarat. We work fully remotely, so there is no office to visit. Calls, reviews and handover all happen online, and we work with clients across India and abroad.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on scope, so we do not publish a price list. After a short discovery call you get a written scope and a fixed price for the first working version, and any change beyond that scope is quoted before it starts.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. A good share of our work is remote, and we schedule calls in your time zone where we can. Payments, contracts and communication are set up to make that straightforward.",
  },
  {
    q: "How do we start?",
    a: "Book a free consultation or send a short brief. We reply with the right questions, a rough scope and an honest view on whether AI belongs in what you are planning.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="section scroll-mt-24 border-t border-border">
      <div className="shell">
        <div className="grid grid-cols-12 gap-8 md:gap-12">
          <Reveal className="col-span-12 lg:col-span-4">
            <SectionLabel index="06" label="FAQ" />
            <h2 className="display-2 mt-5 max-w-[16ch]">
              Questions we get asked first.
            </h2>
            <p className="lede mt-5 max-w-[34ch]">
              If yours is not here,{" "}
              <Link href={CTA.primary.href} className="link-line text-text">
                ask us directly
              </Link>
              .
            </p>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-8" delay={80}>
            <FaqList faqs={HOME_FAQS} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
