import Reveal from "@/components/ui/Reveal";
import { PROCESS } from "@/constants/site";

export default function Process() {
  return (
    <section id="process" className="section scroll-mt-20 border-b border-line">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <p className="label">Process</p>
            <h2 className="h2 mt-4">Talk, plan, build, launch.</h2>
            <p className="body mt-5 max-w-[40ch] text-muted">
              Four steps, and you know what happens in each one. No retainer, no
              discovery workshop, no six-month roadmap.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {PROCESS.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 60}>
              <div className="relative border-l border-line pb-10 pl-8 last:pb-0 md:pb-12 md:pl-10">
                <span
                  className="absolute -left-[7px] top-1.5 h-[13px] w-[13px] rounded-full border-2 border-paper bg-ink"
                  aria-hidden="true"
                />
                <div className="flex items-baseline gap-3">
                  <span className="text-[13px] font-medium tabular-nums text-muted">
                    {step.number}
                  </span>
                  <h3 className="text-[1.25rem] font-semibold tracking-[-0.015em] md:text-[1.375rem]">
                    {step.title}
                  </h3>
                </div>
                <p className="body mt-2 max-w-[58ch] text-muted">{step.detail}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
