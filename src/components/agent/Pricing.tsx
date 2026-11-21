import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const STAGES = [
  {
    stage: "Pilot",
    length: "2 weeks",
    detail:
      "One number, one use case, your real call flow. We build it, you listen to live calls, and we tune it together.",
  },
  {
    stage: "Rollout",
    length: "1–2 weeks",
    detail:
      "More numbers, more languages, the CRM and calendar connections your team needs. Same agent, wider coverage.",
  },
  {
    stage: "Handover",
    length: "Ongoing",
    detail:
      "You keep the prompts, recordings and code. We stay available for changes, or train your team to make them.",
  },
];

export default function Pricing() {
  return (
    <section id="engagement" className="section scroll-mt-20 border-b border-line">
      <div className="shell">
        <SectionHeading
          label="How it runs"
          title="A pilot first. Then you decide."
          intro="We quote per deployment, not per seat. The pilot is a fixed fee and you keep everything from it, whether or not you continue."
        />

        <div className="mt-12 border-t border-line">
          {STAGES.map((row, i) => (
            <Reveal key={row.stage} delay={i * 50}>
              <div className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-8 md:py-8">
                <h3 className="text-[17px] font-semibold md:col-span-3">
                  {row.stage}
                </h3>
                <p className="body-sm text-muted md:col-span-2">{row.length}</p>
                <p className="body max-w-[62ch] text-muted md:col-span-7">
                  {row.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="body-sm mt-6 max-w-[70ch] text-muted">
          Minus a phone number and the call minutes, there are no hidden line
          items. We will put the exact figure in writing before you start.
        </p>
      </div>
    </section>
  );
}
