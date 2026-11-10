import Link from "next/link";
import { ArrowRight, ArrowUpRight, PhoneCall } from "lucide-react";
import Waveform from "@/components/ui/Waveform";
import Counter from "@/components/ui/Counter";
import { LogoMark } from "@/components/ui/Logo";

const METRICS = [
  { value: 100, suffix: "%", label: "Calls answered", note: "No voicemail, no hold music" },
  { value: 620, suffix: "ms", label: "Median response", note: "Faster than a natural pause" },
  { value: 30, suffix: "+", label: "Languages", note: "Including Hindi & Gujarati" },
  { value: 24, suffix: "/7", label: "Coverage", note: "Nights, weekends, holidays" },
];

const INDUSTRIES = [
  "Real estate",
  "Clinics",
  "D2C",
  "SaaS",
  "Logistics",
  "Education",
  "Home services",
  "Finance",
];

export default function AgentHero() {
  return (
    <section className="relative overflow-hidden pt-[68px] md:pt-[76px]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] grid-lines"
        aria-hidden="true"
      />

      <div className="shell relative pt-8 md:pt-12">
        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {/* pitch */}
          <div className="bento grain col-span-12 flex flex-col justify-between p-6 md:p-9 lg:col-span-7 lg:p-10">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                <span className="h-1 w-1 rounded-full bg-accent" />
                Kodeara Voice
              </span>
              <span className="mono-meta hidden text-[9.5px] uppercase tracking-[0.14em] sm:inline">
                Custom AI calling agent
              </span>
            </div>

            <h1 className="mt-10 text-[clamp(2.25rem,5.2vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.045em] md:mt-14">
              <span
                className="rise block"
                style={{ "--d": "40ms" } as React.CSSProperties}
              >
                Every call
              </span>
              <span
                className="rise block text-[var(--muted)]"
                style={{ "--d": "110ms" } as React.CSSProperties}
              >
                answered. Every
              </span>
              <span
                className="rise block"
                style={{ "--d": "180ms" } as React.CSSProperties}
              >
                lead qualified.
              </span>
            </h1>

            <p
              className="lede rise mt-7 max-w-[46ch]"
              style={{ "--d": "260ms" } as React.CSSProperties}
            >
              A custom voice agent that speaks naturally, follows your process
              and writes the outcome back to your CRM. Built and tuned by
              Kodeara — live in two weeks.
            </p>

            <div
              className="rise mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ "--d": "330ms" } as React.CSSProperties}
            >
              <Link href="#demo" className="btn btn-primary w-full sm:w-auto">
                Book a live demo
                <ArrowUpRight size={15} />
              </Link>
              <Link href="#demo" className="btn btn-ghost w-full sm:w-auto">
                <PhoneCall size={14} />
                See a call play out
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
              <span>No scripts to babysit</span>
              <span className="hidden h-3 w-px bg-line-strong sm:block" />
              <span>Works with your CRM & calendar</span>
              <span className="hidden h-3 w-px bg-line-strong sm:block" />
              <span>You own the agent</span>
            </div>
          </div>

          {/* live console */}
          <div
            className="rise col-span-12 flex flex-col gap-3 md:gap-4 lg:col-span-5"
            style={{ "--d": "200ms" } as React.CSSProperties}
          >
            <div className="bento bento-ink grain relative flex min-h-[420px] flex-1 flex-col justify-between p-5 md:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
                  Incoming call
                </span>
                <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-[#7fd39a]">
                  <span className="h-1 w-1 rounded-full bg-[#7fd39a]" />
                  Answered
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.08em] text-white/40">
                    +91 98•• •• 210
                  </p>
                  <p className="mt-1 text-[15px] text-paper">Inbound · New enquiry</p>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/30">
                  00:38
                </span>
              </div>

              <div className="flex items-center gap-3 py-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[var(--accent-soft)]">
                  <LogoMark size={16} />
                </span>
                <div className="flex-1">
                  <p className="text-[13px] text-paper">Aria · Kodeara agent</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/35">
                    Speaking · interruptions enabled
                  </p>
                </div>
                <Waveform bars={12} className="h-6 w-12 text-[#c9beff]/70" />
              </div>

              <div className="space-y-1.5">
                <p className="max-w-[30ch] rounded-xl rounded-tl-sm bg-white/[0.07] px-3 py-2 text-[12px] leading-snug text-white/75">
                  “We have Thursday 11am or Friday 4pm — which suits you?”
                </p>
                <p className="ml-auto max-w-[22ch] rounded-xl rounded-tr-sm bg-paper px-3 py-2 text-[12px] leading-snug text-ink">
                  “Thursday works. What do you need from me?”
                </p>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
                {[
                  { k: "Intent", v: "Demo" },
                  { k: "Fit", v: "High" },
                  { k: "CRM", v: "Synced" },
                ].map((stat) => (
                  <div key={stat.k} className="bg-[#111315] px-2.5 py-2">
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/30">
                      {stat.k}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-white/80">{stat.v}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/40">
                  Next step
                </span>
                <span className="text-[11.5px] text-white/80">
                  Demo booked · Thu, 11:00
                </span>
              </div>
            </div>

            <div className="bento flex items-center justify-between gap-4 px-5 py-4">
              <p className="text-[12.5px] text-muted">
                Want the full call recording and summary?
              </p>
              <Link
                href="#demo"
                className="group inline-flex shrink-0 items-center gap-2 text-[12.5px] text-ink"
              >
                See it live
                <ArrowRight
                  size={13}
                  className="transition-transform duration-500 ease-smooth group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* metrics */}
        <div className="mt-3 grid grid-cols-2 gap-3 md:mt-4 md:grid-cols-4 md:gap-4">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bento bento-lift flex flex-col justify-between gap-6 p-5"
            >
              <p className="text-[clamp(1.6rem,3vw,2.1rem)] leading-none tracking-[-0.04em]">
                <Counter value={metric.value} suffix={metric.suffix} />
              </p>
              <div>
                <p className="text-[12.5px] text-ink">{metric.label}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                  {metric.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* industries */}
      <div className="mt-8 border-y border-line bg-surface/60">
        <div className="shell flex flex-col gap-4 py-5 md:flex-row md:items-center md:gap-10">
          <span className="mono-meta shrink-0 text-[10px] uppercase tracking-[0.16em]">
            Built for
          </span>
          <div className="marquee-mask relative flex-1 overflow-hidden">
            <div className="marquee items-center gap-10">
              {[...INDUSTRIES, ...INDUSTRIES].map((industry, i) => (
                <span
                  key={`${industry}-${i}`}
                  className="flex shrink-0 items-center gap-10 font-mono text-[12px] uppercase tracking-[0.12em] text-[#4f4f49]"
                >
                  {industry}
                  <span className="h-1 w-1 rounded-full bg-line-strong" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
