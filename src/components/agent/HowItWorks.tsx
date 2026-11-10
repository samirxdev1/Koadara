import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const STEPS = [
  {
    index: "01",
    title: "Discovery call",
    body: "We listen to three of your recorded calls, map the questions that actually come in, and agree on what “qualified” means.",
    when: "Day 1–2",
  },
  {
    index: "02",
    title: "Script & voice",
    body: "You approve the conversation flow, tone and edge cases. We choose or clone a voice and lock the guardrails.",
    when: "Day 3–5",
  },
  {
    index: "03",
    title: "Build & connect",
    body: "Knowledge indexed, calendar and CRM connected, escalation rules wired. Your team runs test calls against it.",
    when: "Day 6–10",
  },
  {
    index: "04",
    title: "Tune & go live",
    body: "Real calls with you listening in. We tune weekly against transcripts until the agent holds under pressure.",
    when: "Day 11–14",
  },
];

const NEEDS = [
  "Three recorded calls (or 30 minutes with your team)",
  "Pricing, FAQ and policy documents",
  "Calendar and CRM access",
  "30 minutes a week for tuning",
];

export default function HowItWorks() {
  return (
    <section id="how" className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <SectionHeading
          index="04"
          label="Deployment"
          title="From first call to live in 14 days."
          description="A pilot, not a six-month programme. You hear the agent on your own phone line before you commit to a rollout."
        />

        <div className="grid grid-cols-12 gap-3 md:gap-4">
          <Reveal className="col-span-12 lg:col-span-8">
            <div className="bento flex h-full flex-col p-6 md:p-7">
              {STEPS.map((step, i) => (
                <div
                  key={step.index}
                  className={`grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-2 py-5 sm:grid-cols-[36px_1fr_auto] ${
                    i !== 0 ? "border-t border-line" : ""
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.08em] text-[#a9a79c]">
                    {step.index}
                  </span>
                  <div>
                    <h3 className="text-[15.5px] tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="mt-1 max-w-[54ch] text-[12.5px] leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                  <span className="col-start-2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-muted sm:col-start-auto sm:pt-0.5">
                    {step.when}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-4" delay={80}>
            <div className="bento bento-ink grain bento-lift flex h-full flex-col justify-between gap-8 p-6 md:p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/35">
                    What we need
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#c9beff]/80">
                    4 things
                  </span>
                </div>
                <ul className="mt-5 space-y-3">
                  {NEEDS.map((need) => (
                    <li key={need} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/15 text-[var(--accent-soft)]">
                        <Check size={9} strokeWidth={3} />
                      </span>
                      <span className="text-[12px] leading-relaxed text-white/60">
                        {need}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <p className="text-[12px] leading-relaxed text-white/45">
                  Pilot fee is fixed and credited against your first month if
                  you continue.
                </p>
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-2 text-[12.5px] text-paper"
                >
                  Start a pilot
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-500 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
