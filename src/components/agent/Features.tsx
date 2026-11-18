import { BookOpen, CalendarCheck, Mic, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const FEATURES = [
  {
    icon: <Mic size={16} />,
    title: "A voice that holds up",
    body: "Interruptions, accents and mid-sentence changes handled in under a second — no “sorry, I didn’t catch that”.",
  },
  {
    icon: <BookOpen size={16} />,
    title: "Trained on your business",
    body: "Pricing, policies and availability read from your own documents, so answers stay accurate without rewrites.",
  },
  {
    icon: <CalendarCheck size={16} />,
    title: "Finishes the job",
    body: "Books the slot, writes the summary to your CRM and sends the follow-up. Edge cases transfer to a human.",
  },
  {
    icon: <ShieldCheck size={16} />,
    title: "Yours to keep",
    body: "Prompts, recordings and call data stay in your accounts. No black box and no per-seat surprises.",
  },
];

/**
 * What's inside — four plain-language capabilities, no decorative panels.
 */
export default function Features() {
  return (
    <section id="features" className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <SectionHeading
          label="What's inside"
          title="Not a chatbot with a phone number."
          description="The parts that decide whether an AI caller is useful after the demo: voice, knowledge, systems and guardrails."
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 60}>
              <article className="bento bento-lift flex h-full flex-col gap-6 p-6 md:p-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-[11px] border border-line bg-paper text-ink">
                  {feature.icon}
                </span>
                <div>
                  <h3 className="text-[16.5px] tracking-[-0.02em]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 max-w-[42ch] text-[13px] leading-relaxed text-muted">
                    {feature.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
