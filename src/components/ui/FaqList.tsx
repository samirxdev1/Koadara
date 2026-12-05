import { Plus } from "@/components/icons";

/**
 * Reusable FAQ block. Rendered as native `<details>` elements, so every answer
 * is present in the server HTML and works without JavaScript.
 */
export default function FaqList({
  faqs,
  id,
}: {
  faqs: { q: string; a: string }[];
  id?: string;
}) {
  return (
    <div id={id} className="border-t border-border">
      {faqs.map((faq) => (
        <details key={faq.q} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="text-[15.5px] font-medium tracking-[-0.02em] text-text">
              {faq.q}
            </h3>
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all duration-500 ease-smooth group-open:rotate-45 group-open:border-text group-open:bg-text group-open:text-bg">
              <Plus size={13} />
            </span>
          </summary>
          <p className="max-w-[62ch] pb-6 pr-10 text-[13.5px] leading-relaxed text-muted">
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}
