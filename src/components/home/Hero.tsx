import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Waveform from "@/components/ui/Waveform";
import { LogoMark } from "@/components/ui/Logo";

/**
 * Home hero — one statement, one supporting line, two actions and a single
 * quiet product visual. Deliberately no stat rows, tickers or animated
 * transcripts: a first-time visitor should understand the studio in ~5s.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-[68px] md:pt-[76px]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] grid-lines"
        aria-hidden="true"
      />

      <div className="shell relative pb-10 pt-10 md:pb-14 md:pt-16">
        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {/* statement */}
          <div className="bento grain col-span-12 flex flex-col p-7 md:p-12 lg:col-span-8">
            <span className="mono-meta inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em]">
              <LogoMark size={11} className="text-accent" />
              AI product studio
            </span>

            <h1 className="display-1 mt-10 md:mt-16">
              AI products, built to run your business.
            </h1>

            <p className="lede mt-7 max-w-[46ch]">
              We design and build AI calling agents, SaaS platforms and the
              interfaces around them — one senior team, from architecture to
              launch.
            </p>

            <div className="mt-9 flex flex-col gap-2.5 sm:flex-row">
              <Link href="/ai-calling-agent" className="btn btn-primary">
                Explore the AI agent
                <ArrowUpRight size={15} />
              </Link>
              <Link href="/#contact" className="btn btn-ghost">
                Book a demo
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* quiet product visual */}
          <div className="col-span-12 lg:col-span-4">
            <div className="bento bento-ink grain flex h-full flex-col gap-6 p-6 md:p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
                  Aria · voice agent
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-[#7fd39a]">
                  <span className="h-1 w-1 rounded-full bg-[#7fd39a]" />
                  Live
                </span>
              </div>

              <div className="mt-2 space-y-2">
                <p className="max-w-[30ch] rounded-xl rounded-tl-sm bg-white/[0.07] px-3.5 py-2.5 text-[12.5px] leading-snug text-white/75">
                  “Thursday at 11 works — shall I book it?”
                </p>
                <p className="ml-auto max-w-[22ch] rounded-xl rounded-tr-sm bg-paper px-3.5 py-2.5 text-[12.5px] leading-snug text-ink">
                  “Yes, that works.”
                </p>
              </div>

              <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-4">
                <Waveform bars={22} className="h-5 flex-1 text-[#c9beff]/60" />
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/30">
                  00:38
                </span>
              </div>

              <Link
                href="/ai-calling-agent"
                className="group inline-flex items-center justify-between gap-4 text-[12.5px] text-white/70 transition-colors hover:text-white"
              >
                See how a call runs
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-500 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
