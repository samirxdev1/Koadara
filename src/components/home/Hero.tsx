import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import LiveCallCard from "@/components/home/LiveCallCard";
import { LogoMark } from "@/components/ui/Logo";

const HERO_STATS = [
  { value: "40+", label: "Products" },
  { value: "14 days", label: "To live agent" },
  { value: "99.9%", label: "Uptime" },
];

const CLIENTS = [
  "GrabPDF",
  "SportZY",
  "TechFlow",
  "CloudSync",
  "Innovate AI",
  "StyleConnect",
  "samirxdev",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-[68px] md:pt-[76px]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] grid-lines"
        aria-hidden="true"
      />

      <div className="shell relative pb-8 pt-8 md:pb-10 md:pt-12">
        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {/* ── Main statement ── */}
          <div className="bento grain col-span-12 flex flex-col justify-between p-6 md:p-8 lg:col-span-8 lg:p-10">
            <div className="flex items-center justify-between">
              <span className="mono-meta inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em]">
                <LogoMark size={11} className="text-accent" />
                AI product studio
              </span>
              <span className="mono-meta hidden text-[10px] uppercase tracking-[0.16em] sm:inline">
                Independent studio
              </span>
            </div>

            <h1 className="display-1 mt-14 md:mt-20">
              <span
                className="rise block"
                style={{ "--d": "40ms" } as React.CSSProperties}
              >
                AI products,
              </span>
              <span
                className="rise block text-[var(--muted)]"
                style={{ "--d": "110ms" } as React.CSSProperties}
              >
                built to run
              </span>
              <span
                className="rise block"
                style={{ "--d": "180ms" } as React.CSSProperties}
              >
                your business.
              </span>
            </h1>

            <div className="mt-10 flex flex-col gap-7 md:mt-14">
              <p
                className="lede rise max-w-[44ch]"
                style={{ "--d": "260ms" } as React.CSSProperties}
              >
                We design and build AI calling agents, SaaS platforms and the
                interfaces around them. One senior team, from architecture to
                launch.
              </p>

              <div
                className="rise flex flex-col gap-2.5 sm:flex-row sm:flex-wrap"
                style={{ "--d": "330ms" } as React.CSSProperties}
              >
                <Link
                  href="/ai-calling-agent"
                  className="btn btn-primary w-full sm:w-auto"
                >
                  Explore the agent
                  <ArrowUpRight size={15} />
                </Link>
                <Link
                  href="/#work"
                  className="btn btn-ghost w-full sm:w-auto"
                >
                  Selected work
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="hairline" />

              <dl className="grid grid-cols-3 divide-x divide-line">
                {HERO_STATS.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={i === 0 ? "pr-4" : i === 2 ? "pl-4" : "px-4"}
                  >
                    <dt className="mono-meta text-[9.5px] uppercase tracking-[0.14em]">
                      {stat.label}
                    </dt>
                    <dd className="mt-1.5 text-[17px] tracking-[-0.02em] md:text-[19px]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* ── Flagship product: live AI call ── */}
          <div
            className="rise col-span-12 lg:col-span-4"
            style={{ "--d": "180ms" } as React.CSSProperties}
          >
            <LiveCallCard />
          </div>
        </div>
      </div>

      {/* ── Client strip ── */}
      <div className="border-y border-line bg-surface/60">
        <div className="shell flex flex-col gap-4 py-5 md:flex-row md:items-center md:gap-10">
          <span className="mono-meta shrink-0 text-[10px] uppercase tracking-[0.16em]">
            Shipped for
          </span>
          <div className="marquee-mask relative flex-1 overflow-hidden">
            <div className="marquee items-center gap-10">
              {[...CLIENTS, ...CLIENTS].map((client, i) => (
                <span
                  key={`${client}-${i}`}
                  className="flex shrink-0 items-center gap-10 font-mono text-[12px] uppercase tracking-[0.12em] text-[#4f4f49]"
                >
                  {client}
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
