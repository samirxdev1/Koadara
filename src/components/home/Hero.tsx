import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Waveform from "@/components/ui/Waveform";
import { LogoMark } from "@/components/ui/Logo";

const POINTS = ["Answers every call", "Qualifies the lead", "Books the slot"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line pt-[68px] md:pt-[76px]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] grid-lines opacity-70"
        aria-hidden="true"
      />

      <div className="shell relative grid items-center gap-12 py-14 md:grid-cols-2 md:gap-14 md:py-20">
        {/* copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px] text-muted">
            <LogoMark size={12} className="text-accent" />
            AI product studio
          </span>

          <h1 className="mt-6 text-[clamp(2.7rem,5.4vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.045em]">
            AI voice agents for the calls you miss.
          </h1>

          <p className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-muted">
            Kodeara builds custom AI callers that answer every call, qualify the
            lead and book the appointment — trained on your business and live in
            two weeks.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/ai-calling-agent" className="btn btn-primary">
              Explore the AI agent
              <ArrowUpRight size={16} />
            </Link>
            <Link href="/#contact" className="btn btn-ghost">
              Book a demo
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-muted">
            {POINTS.map((point) => (
              <span key={point} className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-accent" />
                {point}
              </span>
            ))}
          </div>
        </div>

        {/* call card */}
        <div className="rounded-[26px] bg-ink p-6 text-paper shadow-[0_30px_70px_-50px_rgba(13,14,15,0.7)] md:p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[var(--accent-soft)]">
                <LogoMark size={17} />
              </span>
              <div>
                <p className="text-[15px] text-paper">Aria</p>
                <p className="text-[13px] text-white/45">Kodeara voice agent</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7fd39a]" />
              Live
            </span>
          </div>

          <div className="mt-7 space-y-3">
            <p className="max-w-[34ch] rounded-2xl rounded-tl-md bg-white/[0.08] px-4 py-3 text-[15px] leading-relaxed text-white/85">
              “We have Thursday at 11, or Friday afternoon — which suits you?”
            </p>
            <p className="ml-auto max-w-[26ch] rounded-2xl rounded-tr-md bg-paper px-4 py-3 text-[15px] leading-relaxed text-ink">
              “Thursday works. What do you need from me?”
            </p>
            <p className="max-w-[34ch] rounded-2xl rounded-tl-md bg-white/[0.08] px-4 py-3 text-[15px] leading-relaxed text-white/85">
              “Just your name. The invite and a short summary are on their way.”
            </p>
          </div>

          <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
            <Waveform bars={26} className="h-6 flex-1 text-[#c9beff]/70" />
            <span className="text-[13px] tabular-nums text-white/45">00:38</span>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 text-[13px]">
            {[
              { k: "Intent", v: "Demo" },
              { k: "Status", v: "Booked" },
              { k: "CRM", v: "Synced" },
            ].map((item) => (
              <div key={item.k} className="rounded-xl bg-white/[0.05] px-3 py-2.5">
                <p className="text-[12px] text-white/40">{item.k}</p>
                <p className="mt-0.5 text-white/85">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
