import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

/* ── quiet project mocks ─────────────────────────────────────────────────── */

function SportzyMock() {
  return (
    <div className="flex h-full flex-col gap-2 rounded-lg border border-line bg-paper p-3">
      <div className="flex items-center justify-between">
        <span className="h-1.5 w-12 rounded-full bg-ink/70" />
        <span className="h-1.5 w-6 rounded-full bg-line-strong" />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col justify-between rounded-md bg-surface-2/80 p-2">
            <span className="mx-auto mt-1 h-6 w-6 rounded-full bg-line-strong/60" />
            <span className="h-1 w-full rounded-full bg-line-strong/70" />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="h-1 w-8 rounded-full bg-line-strong" />
        <span className="h-3.5 w-12 rounded-full bg-ink" />
      </div>
    </div>
  );
}

function TechflowMock() {
  return (
    <div className="flex h-full gap-2 rounded-lg border border-line bg-paper p-3">
      <div className="flex w-1/4 flex-col gap-1.5 rounded-md bg-surface-2/80 p-2">
        <span className="h-1 w-full rounded-full bg-ink/60" />
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1 w-3/4 rounded-full bg-line-strong/70" />
        ))}
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-end gap-1.5">
          {[42, 66, 54, 78, 60, 88].map((h, i) => (
            <span
              key={i}
              className={`w-full rounded-t-sm ${i === 5 ? "bg-ink/80" : "bg-line-strong/70"}`}
              style={{ height: `${h * 0.55}px` }}
            />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-4 rounded-sm bg-surface-2/80" />
          ))}
        </div>
      </div>
    </div>
  );
}

function GrabpdfMock() {
  return (
    <div className="flex h-full flex-col justify-between rounded-lg border border-line bg-paper p-3">
      <div className="space-y-1.5">
        <span className="block h-1.5 w-2/5 rounded-full bg-ink/70" />
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`block h-1 rounded-full bg-line-strong/70 ${i === 3 ? "w-1/2" : "w-full"}`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="h-1 w-10 rounded-full bg-line-strong" />
        <span className="flex h-5 w-16 items-center justify-center rounded-full bg-ink">
          <span className="h-1 w-8 rounded-full bg-paper/80" />
        </span>
      </div>
    </div>
  );
}

const PROJECTS = [
  {
    name: "SportZY",
    line: "Multi-store sportswear commerce — catalog, checkout and fulfilment in one place.",
    outcome: "+38% repeat orders",
    mock: <SportzyMock />,
  },
  {
    name: "TechFlow",
    line: "Operations dashboard for a logistics platform, from data model to shipped UI.",
    outcome: "11 weeks to launch",
    mock: <TechflowMock />,
  },
  {
    name: "GrabPDF",
    line: "Document tooling and a billing engine that handles thousands of files a day.",
    outcome: "2.4× faster processing",
    mock: <GrabpdfMock />,
  },
];

/**
 * Selected work — three large cards, one line of context and one outcome each.
 */
export default function Work() {
  return (
    <section id="work" className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <SectionHeading
          label="Selected work"
          title={
            <>
              Products that are
              <br className="hidden sm:block" /> still running.
            </>
          }
          description="A short list. Long engagements, shipped software, no case-study theatre."
          action={
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 text-[13px] text-ink"
            >
              <span className="link-line">Start a similar project</span>
              <ArrowUpRight
                size={13}
                className="transition-transform duration-500 ease-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.name} delay={index * 70}>
              <article className="bento bento-lift group flex h-full flex-col overflow-hidden">
                <div className="border-b border-line bg-surface-2/50 p-5">
                  <div className="aspect-[4/3]">{project.mock}</div>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-5 md:p-6">
                  <div>
                    <h3 className="text-[16.5px] tracking-[-0.025em]">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                      {project.line}
                    </p>
                  </div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink/70">
                    {project.outcome}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
