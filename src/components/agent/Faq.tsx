import Reveal from "@/components/ui/Reveal";
import { Plus } from "@/components/ui/icons";
import { SITE } from "@/constants/site";

const FAQS = [
  {
    q: "Will it sound like a robot?",
    a: "Most callers stop noticing within the first half-minute. The agent uses a natural voice model with real pauses and interruption handling, and we tune the pacing against recordings of your own team rather than a generic script. You hear sample calls on your own line before anything goes live.",
  },
  {
    q: "What happens when it does not know the answer?",
    a: "It says so plainly and takes the next useful step: transfer to a person, take the details and promise a callback, or send a follow-up. It is set up never to invent a price, a delivery date or a policy.",
  },
  {
    q: "Can it call people, or only answer?",
    a: "Both. Outbound is used for confirmations, follow-ups and reminders, with consent and a do-not-call list built into the flow. We normally start with inbound calls because that is where the missed money is.",
  },
  {
    q: "Which languages?",
    a: "We set it up for the languages your callers actually use. For most clients that is English, Hindi and Gujarati, including switching mid-sentence. Additional languages are added per deployment, not as a separate product.",
  },
  {
    q: "Who owns the agent?",
    a: "You do. The prompts, configuration, code, recordings and call data sit in accounts you control. If you ever want another team to take it over, there is nothing closed to hand across.",
  },
  {
    q: "How are recordings handled?",
    a: "Calls disclose recording where the law requires it, consent is logged, and access is restricted by role. Sensitive fields can be redacted from transcripts and retention periods are set per deployment. We sign a DPA where you need one.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section scroll-mt-20 border-b border-line">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="lg:sticky lg:top-24">
              <p className="label">Questions</p>
              <h2 className="h2 mt-4">What people ask on the first call.</h2>
              <p className="body mt-4 max-w-[34ch] text-muted">
                Still unsure? Ask directly — you will get specifics, not a
                brochure.
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="body-sm mt-5 inline-block text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
              >
                {SITE.email}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-line">
            {FAQS.map((faq, i) => (
              <Reveal key={faq.q} delay={Math.min(i, 4) * 40}>
                <details className="group border-b border-line">
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    <span className="text-[17px] font-medium tracking-[-0.01em]">
                      {faq.q}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition-transform duration-300 group-open:rotate-45">
                      <Plus size={15} />
                    </span>
                  </summary>
                  <p className="body max-w-[64ch] pb-6 pr-10 text-muted">
                    {faq.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
