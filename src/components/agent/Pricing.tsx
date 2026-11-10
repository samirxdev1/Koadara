import Link from "next/link";
import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const PLANS = [
  {
    name: "Pilot",
    tagline: "For proving it on your own line.",
    volume: "500",
    volumeNote: "minutes · 14-day pilot",
    features: [
      "1 agent, 1 language",
      "Knowledge base from your docs",
      "One calendar or CRM connection",
      "Live call monitoring with our team",
      "Weekly tuning call",
    ],
    cta: "Request pilot pricing",
    href: "/#contact",
    highlight: false,
  },
  {
    name: "Production",
    tagline: "For teams taking calls every day.",
    volume: "5,000",
    volumeNote: "minutes / month",
    features: [
      "Up to 3 agents and 3 languages",
      "Unlimited integrations",
      "Qualification, routing and handoff",
      "QA dashboard, transcripts, recordings",
      "Priority support and monthly review",
    ],
    cta: "Book a demo",
    href: "/#contact",
    highlight: true,
  },
  {
    name: "Scale",
    tagline: "For high volume and regulated teams.",
    volume: "Custom",
    volumeNote: "minutes · dedicated capacity",
    features: [
      "Dedicated infrastructure & voice",
      "Custom model routing and LLM choice",
      "99.9% uptime SLA",
      "DPDP / GDPR review support",
      "Named engineer on call",
    ],
    cta: "Talk to us",
    href: "/#contact",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <SectionHeading
          index="06"
          label="Pricing"
          title="Scoped per deployment, not per seat."
          description="Every agent is built around your call flow. We price the pilot first, then the rollout — with usage you can see."
        />

        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {PLANS.map((plan, i) => (
            <Reveal
              key={plan.name}
              className="col-span-12 md:col-span-4"
              delay={i * 70}
            >
              <article
                className={`bento bento-lift grain flex h-full flex-col justify-between gap-8 p-6 md:p-7 ${
                  plan.highlight ? "bento-ink" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[9.5px] uppercase tracking-[0.14em] ${
                        plan.highlight ? "text-white/40" : "text-muted"
                      }`}
                    >
                      {plan.name}
                    </span>
                    {plan.highlight ? (
                      <span className="rounded-full border border-[#c9beff]/30 bg-[#c9beff]/10 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-[var(--accent-soft)]">
                        Most deployed
                      </span>
                    ) : (
                      <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#b4b2a7]">
                        0{i + 1}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-6 text-[13px] ${
                      plan.highlight ? "text-white/50" : "text-muted"
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <p
                    className={`mt-3 text-[clamp(1.9rem,3vw,2.4rem)] leading-none tracking-[-0.045em] ${
                      plan.highlight ? "text-paper" : "text-ink"
                    }`}
                  >
                    {plan.volume}
                  </p>
                  <p
                    className={`mt-1.5 font-mono text-[9px] uppercase tracking-[0.1em] ${
                      plan.highlight ? "text-white/35" : "text-muted"
                    }`}
                  >
                    {plan.volumeNote}
                  </p>

                  <div
                    className={`my-6 h-px w-full ${
                      plan.highlight ? "bg-white/12" : "bg-line"
                    }`}
                  />

                  <ul className="space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          size={12}
                          strokeWidth={2.5}
                          className={`mt-0.5 shrink-0 ${
                            plan.highlight
                              ? "text-[var(--accent-soft)]"
                              : "text-ink/60"
                          }`}
                        />
                        <span
                          className={`text-[12.5px] leading-snug ${
                            plan.highlight ? "text-white/60" : "text-[#3f3f39]"
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div
                    className={`mb-4 flex items-baseline justify-between border-t pt-4 ${
                      plan.highlight ? "border-white/12" : "border-line"
                    }`}
                  >
                    <span
                      className={`font-mono text-[9px] uppercase tracking-[0.1em] ${
                        plan.highlight ? "text-white/35" : "text-muted"
                      }`}
                    >
                      Pricing
                    </span>
                    <span
                      className={`text-[13px] ${
                        plan.highlight ? "text-paper" : "text-ink"
                      }`}
                    >
                      Scoped
                    </span>
                  </div>
                  <Link
                    href={plan.href}
                    className={`btn w-full ${
                      plan.highlight ? "btn-light" : "btn-ghost"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 border-t border-line pt-5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted">
          Pilots start at a fixed fee, credited against your first month if you
          continue · unused minutes roll over for 30 days · overage billed at the
          agreed rate
        </Reveal>
      </div>
    </section>
  );
}
