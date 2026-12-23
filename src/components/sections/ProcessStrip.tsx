import type { ReactNode } from "react";
import Link from "next/link";
import { CTA } from "@/config/site";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";

export const PROCESS_STEPS = [
  {
    index: "01",
    title: "Talk",
    body: "A short call. We ask what the business actually does and where the time or money is leaking — not what sounds impressive in a proposal.",
    meta: "30 minutes",
  },
  {
    index: "02",
    title: "Plan",
    body: "You get a written scope, a milestone timeline and a fixed price for the first working version, before any code is written.",
    meta: "2–3 days",
  },
  {
    index: "03",
    title: "Build",
    body: "Weekly builds you can click and test. You review real screens in your browser instead of reading a status update.",
    meta: "Weekly demos",
  },
  {
    index: "04",
    title: "Run",
    body: "We launch, monitor and hand over. You keep the code, the accounts and the documentation, with a recorded walkthrough.",
    meta: "After launch",
  },
];

/**
 * Four-step process strip. Shared by the home page and every inner page so the
 * explanation of how we work stays identical wherever it appears.
 */
export default function ProcessStrip({
  index = "03",
  label = "Process",
  title = "Four steps, no surprises.",
  description = "Fixed scope, weekly demos and one point of contact from the first call to handover.",
  action,
}: {
  index?: string;
  label?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <section data-process className="section border-t border-border">
      <div className="shell">
        <SectionHead
          index={index}
          label={label}
          title={title}
          description={description}
          action={
            action ?? (
              <Link href={CTA.primary.href} className="link-line text-[13px] text-text">
                {CTA.primary.label}
              </Link>
            )
          }
        />

        <div className="relative mb-7 h-px bg-border" aria-hidden="true"><span data-process-progress className="absolute inset-y-0 left-0 w-full origin-left scale-x-0 bg-accent" /><span className="absolute -top-[5px] left-0 h-3 w-3 rotate-45 border border-accent bg-bg" /></div>
        <ol className="grid grid-cols-1 gap-px overflow-hidden border-t border-border md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.index} delay={i * 60} as="li">
              <div className="group relative flex h-full flex-col border-b border-border pt-7 md:border-r md:pr-6 md:last:border-r-0 lg:border-b-0">
                <div className="flex items-center gap-3">
                  <span className="mono tabular-nums">{step.index}</span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-border transition-colors duration-500 group-hover:bg-text"
                  />
                </div>
                <h3 className="display-3 mt-6">{step.title}</h3>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted">
                  {step.body}
                </p>
                <p className="mono mt-6 pb-7 uppercase">{step.meta}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
