import FaqList from "@/components/ui/FaqList";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";

/**
 * FAQ block for inner pages: a heading column and the accordion beside it.
 * The FAQPage JSON-LD is emitted by the page, which owns the same data.
 */
export default function FaqBlock({
  index,
  label = "FAQ",
  title,
  faqs,
  id,
}: {
  index: string;
  label?: string;
  title: string;
  faqs: { q: string; a: string }[];
  id?: string;
}) {
  return (
    <section id={id} className="section border-t border-border">
      <div className="shell">
        <div className="grid grid-cols-12 gap-8 md:gap-12">
          <Reveal className="col-span-12 lg:col-span-4">
            <SectionLabel index={index} label={label} />
            <h2 className="display-2 mt-5 max-w-[18ch]">{title}</h2>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-8" delay={80}>
            <FaqList faqs={faqs} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
