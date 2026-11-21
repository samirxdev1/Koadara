import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { WhatsApp } from "@/components/ui/icons";
import { APPROACH, whatsappHref } from "@/constants/site";

export default function Approach() {
  return (
    <section id="approach" className="section scroll-mt-20 border-b border-line">
      <div className="shell">
        <SectionHeading
          label="How we work"
          title="The details clients ask about first."
          intro="Plain answers on time, money and ownership. If something is unclear, ask us on WhatsApp before you commit to anything."
        />

        <dl className="mt-12 border-t border-line">
          {APPROACH.map((row, i) => (
            <Reveal key={row.term} delay={i * 50}>
              <div className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-8 md:py-8">
                <dt className="body-sm font-semibold md:col-span-3">{row.term}</dt>
                <dd className="body max-w-[68ch] text-muted md:col-span-9">
                  {row.detail}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button href={whatsappHref()} external>
            <WhatsApp size={18} />
            Ask a question on WhatsApp
          </Button>
          <p className="body-sm text-muted">
            A person replies, usually the same day.
          </p>
        </div>
      </div>
    </section>
  );
}
