import Link from "next/link";
import { ArrowUpRight, Check, MicOff, PhoneCall, PhoneOff, Grid3x3 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Waveform from "@/components/ui/Waveform";
import { LogoMark } from "@/components/ui/Logo";

const POINTS = [
  {
    title: "Sounds like a person, not a prompt",
    body: "Interruptions, accents, pauses and mid-sentence changes — handled in under a second.",
  },
  {
    title: "Trained on your business",
    body: "Pricing, availability, policies and objections, sourced from your own documents.",
  },
  {
    title: "Finishes the job",
    body: "Books the slot, updates the CRM, sends the follow-up, flags the edge cases to a human.",
  },
];

const QUEUE = [
  { label: "Inbound", meta: "+91 98••• 21", status: "Booked", tone: "text-[#7fd39a]" },
  { label: "Outbound", meta: "Rahul S.", status: "Qualified", tone: "text-[var(--accent-soft)]" },
  { label: "Support", meta: "Order #4821", status: "Resolved", tone: "text-white/45" },
];

export default function AgentSpotlight() {
  return (
    <section id="agent" className="pb-16 scroll-mt-24 md:pb-24">
      <div className="shell">
        <Reveal>
          <div className="bento bento-ink grain relative overflow-hidden">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#5b3fe4]/10 blur-3xl" />

            <div className="relative grid gap-10 p-6 md:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:p-12">
              {/* narrative */}
              <div className="flex flex-col justify-between gap-10">
                <div>
                  <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                    <span>02</span>
                    <span className="h-px w-6 bg-white/20" aria-hidden="true" />
                    <span>Flagship product</span>
                  </div>

                  <h2 className="display-2 mt-5 max-w-[19ch] text-paper">
                    Meet Aria — an AI caller built for your business.
                  </h2>
                  <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-white/50">
                    Not a scripted IVR. A custom voice agent that handles real
                    conversations, qualifies leads and books appointments while
                    your team does the work that needs a human.
                  </p>

                  <ul className="mt-8 space-y-4">
                    {POINTS.map((point) => (
                      <li key={point.title} className="flex gap-3.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/15 text-[var(--accent-soft)]">
                          <Check size={11} strokeWidth={2.5} />
                        </span>
                        <div>
                          <p className="text-[13.5px] font-medium text-white/85">
                            {point.title}
                          </p>
                          <p className="mt-1 max-w-[42ch] text-[12.5px] leading-relaxed text-white/40">
                            {point.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link href="/ai-calling-agent" className="btn btn-light">
                    Explore the calling agent
                    <ArrowUpRight size={15} />
                  </Link>
                  <Link
                    href="/ai-calling-agent#demo"
                    className="btn border border-white/15 text-paper hover:border-white/40"
                  >
                    <PhoneCall size={14} />
                    Book a live demo
                  </Link>
                </div>
              </div>

              {/* product console */}
              <div className="flex h-full flex-col rounded-bento border border-white/10 bg-[#101214] p-3">
                <div className="flex items-center justify-between border-b border-white/8 px-2 pb-3">
                  <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/35">
                    <LogoMark size={11} className="text-[var(--accent-soft)]" />
                    kodeara.voice / calls
                  </div>
                  <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/35">
                    <span className="h-1 w-1 rounded-full bg-[#4ade80]" />
                    Live
                  </span>
                </div>

                <div className="grid flex-1 gap-2 pt-3 sm:grid-cols-[140px_1fr]">
                  {/* call queue */}
                  <div className="flex flex-col gap-1.5">
                    {QUEUE.map((item, i) => (
                      <div
                        key={item.label}
                        className={`rounded-lg border px-2.5 py-2 ${
                          i === 0
                            ? "border-white/15 bg-white/[0.06]"
                            : "border-white/8 bg-white/[0.02]"
                        }`}
                      >
                        <p className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/35">
                          {item.label}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-white/70">
                          {item.meta}
                        </p>
                        <p
                          className={`mt-1 font-mono text-[8.5px] uppercase tracking-[0.08em] ${item.tone}`}
                        >
                          {item.status}
                        </p>
                      </div>
                    ))}

                    <div className="mt-auto rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-2">
                      <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
                        Today
                      </p>
                      <p className="mt-1 text-[11px] text-white/70">128 calls</p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-[#7fd39a]">
                        98% answered
                      </p>
                    </div>
                  </div>

                  {/* active call */}
                  <div className="flex flex-col justify-between rounded-lg border border-white/8 bg-white/[0.02] p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[12px] text-white/85">Inbound call</p>
                        <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/35">
                          Aria · 00:42
                        </p>
                      </div>
                      <Waveform
                        bars={12}
                        className="h-5 w-14 text-[#c9beff]/70"
                      />
                    </div>

                    <div className="my-3 space-y-1.5">
                      <p className="max-w-[24ch] rounded-lg rounded-tl-sm bg-white/[0.07] px-2.5 py-1.5 text-[10.5px] leading-snug text-white/70">
                        “I can fit you in Thursday at 11 — shall I book it?”
                      </p>
                      <p className="ml-auto max-w-[20ch] rounded-lg rounded-tr-sm bg-paper/95 px-2.5 py-1.5 text-[10.5px] leading-snug text-ink">
                        “Yes, that works.”
                      </p>
                      <p className="max-w-[26ch] rounded-lg rounded-tl-sm bg-white/[0.07] px-2.5 py-1.5 text-[10.5px] leading-snug text-white/70">
                        “Booked. Invite and summary are on their way.”
                      </p>
                    </div>

                    <div className="my-2 flex items-center justify-center gap-2">
                      {[
                        { icon: <MicOff size={11} />, label: "Mute" },
                        { icon: <Grid3x3 size={11} />, label: "Keypad" },
                        { icon: <PhoneOff size={11} />, label: "End" },
                      ].map((control) => (
                        <span
                          key={control.label}
                          className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                            control.label === "End"
                              ? "border-[#c0605a]/40 bg-[#c0605a]/15 text-[#e08f8a]"
                              : "border-white/10 bg-white/[0.04] text-white/45"
                          }`}
                          aria-hidden="true"
                        >
                          {control.icon}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-white/8 bg-white/10">
                      {[
                        { k: "Sentiment", v: "0.86" },
                        { k: "Latency", v: "620ms" },
                        { k: "Duration", v: "2:14" },
                      ].map((stat) => (
                        <div key={stat.k} className="bg-[#141619] px-2 py-1.5">
                          <p className="font-mono text-[8px] uppercase tracking-[0.08em] text-white/30">
                            {stat.k}
                          </p>
                          <p className="text-[10.5px] text-white/75">{stat.v}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/35">
                    Transcript · summary · recording
                  </span>
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-[var(--accent-soft)]">
                    Synced to CRM
                  </span>
                </div>
              </div>
            </div>

            <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/35 md:px-12">
              <span>Custom-built agents · your voice, your rules</span>
              <span>30+ languages · 24/7 coverage</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
