import Link from "next/link";
import { Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const FAQS = [
  {
    q: "Will it sound like a robot?",
    a: "Most callers don't notice within the first thirty seconds. The agent uses a natural voice model with real pauses, backchannels and interruption handling — and we tune pacing against recordings of your own team, not a generic template. You hear sample calls on your line before going live.",
  },
  {
    q: "What happens when it doesn't know the answer?",
    a: "It says so, plainly, and takes the next useful action: transfer to a human, capture the details and commit to a callback, or send a follow-up. The agent is configured never to invent pricing, availability or policy.",
  },
  {
    q: "Can it make outbound calls as well as answer?",
    a: "Yes. Outbound calling is available for follow-ups, confirmations and reactivation campaigns, with consent and do-not-call scrubbing built into the flow. We usually start with inbound because it's the cleanest way to measure value.",
  },
  {
    q: "Which languages can it handle?",
    a: "Over thirty, including English, Hindi, Gujarati, Marathi and Spanish. The agent auto-detects the caller's language and can code-switch mid-sentence — a common requirement for Indian businesses.",
  },
  {
    q: "How is the agent built — and who owns it?",
    a: "We build it on top of production-grade speech and LLM providers, wired into your systems through a small, documented service layer. The prompts, configuration, code and data belong to you. There is no per-seat lock-in and no black box you can't inspect.",
  },
  {
    q: "What does a pilot involve?",
    a: "Two weeks, one use case, one phone number. We build and tune the agent with your team listening to live calls, then review the transcript and outcome data together. If it isn't working, you don't roll it out — you keep the recordings and findings.",
  },
  {
    q: "How do you handle recordings and consent?",
    a: "Calls disclose recording at the start where required, consent is logged, and access is restricted by role. Sensitive fields can be redacted from transcripts, and retention windows are set per deployment. We sign DPAs and support your DPDP or GDPR review.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <div className="grid grid-cols-12 gap-8 md:gap-12">
          <div className="col-span-12 lg:col-span-4">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <div className="eyebrow flex items-center gap-2.5">
                  <span>07</span>
                  <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                  <span>Questions</span>
                </div>
                <h2 className="display-2 mt-4">
                  The things people ask on the first call.
                </h2>
                <p className="lede mt-4 max-w-[34ch]">
                  Still unsure? Ask us directly — we answer with specifics, not
                  a brochure.
                </p>
                <Link
                  href="/#contact"
                  className="link-line mt-6 inline-flex text-[13px] text-ink"
                >
                  hello@kodeara.in
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-8">
            <div className="border-t border-line">
              {FAQS.map((faq, i) => (
                <Reveal key={faq.q} delay={Math.min(i, 4) * 40}>
                  <details className="group border-b border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                      <span className="text-[15px] tracking-[-0.02em]">
                        {faq.q}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-all duration-500 ease-smooth group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-paper">
                        <Plus size={13} />
                      </span>
                    </summary>
                    <p className="max-w-[62ch] pb-6 pr-10 text-[13px] leading-relaxed text-muted">
                      {faq.a}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
