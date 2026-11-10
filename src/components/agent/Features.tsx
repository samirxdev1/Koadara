import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  Check,
  Languages,
  Mic,
  ShieldCheck,
  Target,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Waveform from "@/components/ui/Waveform";

function TileTop({
  icon,
  label,
  dark = false,
}: {
  icon: React.ReactNode;
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-[11px] border ${
          dark
            ? "border-white/12 bg-white/[0.05] text-[var(--accent-soft)]"
            : "border-line bg-paper text-ink"
        }`}
      >
        {icon}
      </span>
      <span
        className={`font-mono text-[9px] uppercase tracking-[0.12em] ${
          dark ? "text-white/25" : "text-[#b4b2a7]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

const DOCS = [
  { name: "pricing-2026.pdf", meta: "12 pages · indexed" },
  { name: "service-faq.md", meta: "48 answers · indexed" },
  { name: "booking-rules.json", meta: "live calendar" },
  { name: "policies.pdf", meta: "refund · privacy" },
];

const INTEGRATIONS = [
  ["HubSpot", "Salesforce", "Pipedrive", "Zoho"],
  ["Google Calendar", "Outlook", "Calendly"],
];

export default function Features() {
  return (
    <section id="features" className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <SectionHeading
          index="03"
          label="What's inside"
          title="Not a chatbot with a phone number."
          description="The parts that decide whether an AI caller is useful after the demo: voice, knowledge, systems and guardrails."
        />

        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {/* voice */}
          <Reveal className="col-span-12 lg:col-span-7">
            <article className="bento bento-ink grain bento-lift flex h-full min-h-[340px] flex-col justify-between gap-8 p-6 md:p-7">
              <TileTop
                dark
                icon={<Mic size={16} />}
                label="Voice engine"
              />
              <div>
                <h3 className="display-3 max-w-[20ch] text-paper">
                  Voice that survives real conversations.
                </h3>
                <p className="mt-3 max-w-[48ch] text-[13px] leading-relaxed text-white/45">
                  Built for the messy parts — callers talking over the agent,
                  changing their mind mid-sentence, or switching language
                  without warning.
                </p>
              </div>

              <div className="rounded-tile border border-white/10 bg-white/[0.03] px-4 py-5">
                <Waveform
                  bars={52}
                  className="mx-auto h-14 max-w-[440px] text-[#c9beff]/80"
                />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/30">
                  <span>Live audio · barge-in enabled</span>
                  <span>Latency 620 ms</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {[
                  "Interruption handling",
                  "Accent-adaptive ASR",
                  "Natural pauses & fillers",
                  "Sentiment-aware pacing",
                ].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2 text-[11.5px] text-white/55"
                  >
                    <Check size={11} className="text-[var(--accent-soft)]" />
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          {/* knowledge */}
          <Reveal className="col-span-12 lg:col-span-5" delay={70}>
            <article className="bento bento-lift flex h-full flex-col justify-between gap-8 p-6 md:p-7">
              <TileTop icon={<BookOpen size={16} />} label="Knowledge" />
              <div>
                <h3 className="display-3">Your knowledge, not the internet.</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  The agent answers from your documents and live systems — and
                  says “let me get a human” when it should.
                </p>
              </div>

              <div className="overflow-hidden rounded-tile border border-line">
                {DOCS.map((doc, i) => (
                  <div
                    key={doc.name}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 ${
                      i !== 0 ? "border-t border-line" : ""
                    }`}
                  >
                    <span className="truncate font-mono text-[10px] text-ink">
                      {doc.name}
                    </span>
                    <span className="shrink-0 font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted">
                      {doc.meta}
                    </span>
                  </div>
                ))}
              </div>

              <p className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted">
                Retrieval-augmented · refreshed nightly
              </p>
            </article>
          </Reveal>

          {/* CRM */}
          <Reveal className="col-span-12 md:col-span-6 lg:col-span-4">
            <article className="bento bento-lift group flex h-full flex-col justify-between gap-6 p-6">
              <TileTop icon={<CalendarCheck size={16} />} label="Systems" />
              <div>
                <h3 className="text-[17px] tracking-[-0.025em]">
                  Books, updates, logs.
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  Reads your calendar, writes to your CRM, triggers follow-ups.
                </p>
              </div>
              <div className="space-y-2">
                {INTEGRATIONS[0].map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center justify-between rounded-md border border-line px-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.06em] text-muted"
                  >
                    {tool}
                    <Check size={11} className="text-ink/60" />
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          {/* qualification */}
          <Reveal className="col-span-12 md:col-span-6 lg:col-span-4" delay={60}>
            <article className="bento bento-lift flex h-full flex-col justify-between gap-6 p-6">
              <TileTop icon={<Target size={16} />} label="Qualification" />
              <div>
                <h3 className="text-[17px] tracking-[-0.025em]">
                  Your rules, scored.
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  Custom fields, scoring and routing — so sales only sees leads
                  worth calling back.
                </p>
              </div>

              <div className="rounded-tile border border-line p-3.5">
                <div className="flex items-end justify-between">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted">
                    Lead score
                  </span>
                  <span className="text-[18px] leading-none tracking-[-0.03em]">
                    82<span className="text-[10px] text-muted">/100</span>
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    { label: "Budget", width: "82%" },
                    { label: "Timeline", width: "64%" },
                    { label: "Authority", width: "91%" },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="flex justify-between font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
                        <span>{row.label}</span>
                      </div>
                      <div className="mt-1 h-[3px] w-full overflow-hidden rounded-full bg-surface-2">
                        <div
                          className="h-full rounded-full bg-ink/70"
                          style={{ width: row.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          {/* analytics */}
          <Reveal className="col-span-12 md:col-span-6 lg:col-span-4" delay={120}>
            <article className="bento bento-soft bento-lift flex h-full flex-col justify-between gap-6 p-6">
              <TileTop icon={<BarChart3 size={16} />} label="Analytics" />
              <div>
                <h3 className="text-[17px] tracking-[-0.025em]">
                  Every call, reviewable.
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  Recordings, transcripts, dispositions and QA flags in one
                  place.
                </p>
              </div>

              <div className="flex h-[74px] items-end gap-1.5 rounded-tile border border-line bg-surface px-3 pb-3 pt-4">
                {[38, 52, 44, 66, 58, 74, 49, 81, 63, 92, 70, 86].map(
                  (height, i) => (
                    <span
                      key={i}
                      className={`flex-1 rounded-[2px] ${
                        i === 9 ? "bg-ink" : "bg-line-strong"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>
              <div className="flex justify-between font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
                <span>Answer rate</span>
                <span>98%</span>
              </div>
            </article>
          </Reveal>

          {/* multilingual */}
          <Reveal className="col-span-12 lg:col-span-5">
            <article className="bento bento-lift flex h-full flex-col justify-between gap-7 p-6 md:p-7">
              <TileTop icon={<Languages size={16} />} label="Language" />
              <div>
                <h3 className="display-3">Sounds local, everywhere.</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  Auto-detects the caller&apos;s language and matches their
                  register — formal, casual, or code-switching mid-sentence.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "English",
                  "हिन्दी",
                  "ગુજરાતી",
                  "Español",
                  "Français",
                  "العربية",
                  "Deutsch",
                  "Bahasa",
                  "+22 more",
                ].map((lang, i) => (
                  <span
                    key={lang}
                    className={`rounded-full border px-2.5 py-1 text-[11px] ${
                      i === 8
                        ? "border-ink bg-ink text-paper"
                        : "border-line bg-paper text-[#4f4f49]"
                    }`}
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          {/* compliance */}
          <Reveal className="col-span-12 lg:col-span-7" delay={70}>
            <article className="bento bento-lift flex h-full flex-col justify-between gap-7 p-6 md:p-7">
              <TileTop icon={<ShieldCheck size={16} />} label="Guardrails" />
              <div>
                <h3 className="display-3 max-w-[24ch]">
                  Compliance isn&apos;t an afterthought.
                </h3>
                <p className="mt-2 max-w-[48ch] text-[13px] leading-relaxed text-muted">
                  Consent capture, recording disclosure and do-not-call
                  scrubbing are part of the call flow, not a policy document.
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {[
                    "Consent + disclosure at greeting",
                    "DNC & suppression lists",
                    "PII redaction in transcripts",
                    "Retention & residency controls",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[12.5px] leading-snug text-[#3f3f39]"
                    >
                      <Check size={12} className="mt-0.5 shrink-0 text-ink/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="border-t border-line pt-4 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted">
                DPDP-ready · GDPR-ready · human handoff by default
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
