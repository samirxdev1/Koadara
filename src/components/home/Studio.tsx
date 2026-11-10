import Link from "next/link";
import { ArrowUpRight, Handshake, Timer, Code2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { LogoMark } from "@/components/ui/Logo";

const PROCESS = [
  {
    index: "01",
    title: "Discover",
    body: "Two workshops: what the product must do, what already exists, and where AI actually earns its place.",
    when: "Week 1",
  },
  {
    index: "02",
    title: "Architect",
    body: "Data, models, interfaces and the deployment path — decided on paper before a line of code is written.",
    when: "Week 1–2",
  },
  {
    index: "03",
    title: "Build",
    body: "Weekly working demos. Interface, backend and the agent trained together, not in separate lanes.",
    when: "Week 2–6",
  },
  {
    index: "04",
    title: "Launch",
    body: "Instrumentation, handover and a tuning window once real traffic and real calls hit production.",
    when: "Week 6+",
  },
];

const VALUES = [
  {
    icon: <Handshake size={16} />,
    title: "Senior only",
    body: "The people in your kickoff write the code. No handoffs to a junior bench.",
  },
  {
    icon: <Timer size={16} />,
    title: "Weekly demos",
    body: "Progress you can click on every Friday — not a status deck and a waiting room.",
  },
  {
    icon: <Code2 size={16} />,
    title: "You own it",
    body: "Code, prompts, data and infrastructure stay yours. No proprietary black box.",
  },
];

export default function Studio() {
  return (
    <section id="studio" className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <SectionHeading
          index="04"
          label="The studio"
          title={
            <>
              A small studio,
              <br className="hidden sm:block" /> deliberately.
            </>
          }
          description="Fewer projects, longer engagements, and the same three people from kickoff to launch."
          action={
            <Link href="/team" className="link-line text-[13px] text-ink">
              Meet the team
            </Link>
          }
        />

        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {/* process */}
          <Reveal className="col-span-12 lg:col-span-7">
            <div className="bento grain flex h-full flex-col p-6 md:p-8">
              <div className="flex items-center justify-between">
                <span className="mono-meta text-[10px] uppercase tracking-[0.14em]">
                  How we work
                </span>
                <span className="mono-meta text-[10px]">06–10 weeks</span>
              </div>

              <div className="mt-6 flex-1">
                {PROCESS.map((step, i) => (
                  <div
                    key={step.index}
                    className={`grid grid-cols-[32px_1fr_auto] items-start gap-4 py-4 ${
                      i !== 0 ? "border-t border-line" : ""
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-[0.08em] text-[#a9a79c]">
                      {step.index}
                    </span>
                    <div>
                      <h3 className="text-[16px] tracking-[-0.02em]">
                        {step.title}
                      </h3>
                      <p className="mt-1 max-w-[46ch] text-[13px] leading-relaxed text-muted">
                        {step.body}
                      </p>
                    </div>
                    <span className="whitespace-nowrap pt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                      {step.when}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* statement */}
          <Reveal className="col-span-12 lg:col-span-5" delay={80}>
            <div className="bento bento-ink grain bento-lift flex h-full flex-col justify-between p-6 md:p-8">
              <div className="flex items-start justify-between">
                <LogoMark size={22} className="text-[var(--accent-soft)]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/30">
                  Since 2023
                </span>
              </div>

              <blockquote className="mt-12">
                <p className="text-[clamp(1.4rem,2.1vw,1.85rem)] leading-[1.22] tracking-[-0.035em] text-paper">
                  “We take on fewer projects — and then stay uncomfortably close
                  to them.”
                </p>
                <footer className="mt-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-white/25" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                    Samir Mansuri · Founder
                  </span>
                </footer>
              </blockquote>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                {[
                  { k: "Team", v: "3" },
                  { k: "Live products", v: "40+" },
                  { k: "Avg. tenure", v: "2 yrs" },
                ].map((stat) => (
                  <div key={stat.k}>
                    <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/35">
                      {stat.k}
                    </p>
                    <p className="mt-1 text-[16px] text-paper">{stat.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* values */}
          {VALUES.map((value, i) => (
            <Reveal
              key={value.title}
              className="col-span-12 md:col-span-4"
              delay={i * 60}
            >
              <div className="bento bento-lift group flex h-full min-h-[176px] flex-col justify-between p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-[11px] border border-line bg-paper text-ink transition-colors duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                  {value.icon}
                </span>
                <div className="mt-8">
                  <h3 className="text-[15.5px] tracking-[-0.02em]">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 max-w-[32ch] text-[12.5px] leading-relaxed text-muted">
                    {value.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-tile border border-line bg-surface px-5 py-4">
          <p className="text-[13px] text-muted">
            Based in India, working with teams across three time zones.
          </p>
          <Link
            href="/team"
            className="group inline-flex items-center gap-2 text-[13px] text-ink"
          >
            Who you&apos;ll work with
            <span className="arrow-chip !h-7 !w-7">
              <ArrowUpRight size={13} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
