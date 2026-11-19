import Link from "next/link";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Waveform from "@/components/ui/Waveform";

export default function AgentCta() {
  return (
    <section className="pb-16 md:pb-24">
      <div className="shell">
        <Reveal>
          <div className="bento bento-ink grain relative overflow-hidden">
            <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[#5b3fe4]/12 blur-3xl" />
            <div className="relative grid gap-10 p-7 md:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.16em] text-white/40">
                  <span className="h-1 w-1 rounded-full bg-[var(--accent-soft)]" />
                  Next step
                </div>
                <h2 className="display-1 mt-5 max-w-[16ch] text-paper">
                  Put a working agent on your next call.
                </h2>
                <p className="mt-5 max-w-[46ch] text-[15.5px] leading-relaxed text-white/45">
                  Fifteen minutes, one phone line, no slide deck. We&apos;ll call
                  your agent, then show you what it takes to make it yours.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Link href="/#contact" className="btn btn-light w-full">
                  Book a live demo
                  <ArrowUpRight size={15} />
                </Link>
                <a
                  href="mailto:hello@kodeara.in?subject=AI%20calling%20agent%20demo"
                  className="btn w-full border border-white/15 text-paper hover:border-white/40"
                >
                  <PhoneCall size={14} />
                  hello@kodeara.in
                </a>
                <p className="mt-1 text-center font-mono text-[11.5px] uppercase tracking-[0.12em] text-white/25">
                  Typical reply within one business day
                </p>
              </div>
            </div>

            <div className="relative border-t border-white/10 px-7 py-6 md:px-12">
              <Waveform
                bars={60}
                className="h-10 w-full text-white/12"
                barClassName="!w-[2px]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
