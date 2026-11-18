const CLIENTS = [
  "GrabPDF",
  "SportZY",
  "TechFlow",
  "CloudSync",
  "StyleConnect",
];

/**
 * Proof strip — one quiet band between the hero and the services list.
 * Static wordmarks, one line of client evidence. No marquee.
 */
export default function Proof() {
  return (
    <section className="border-y border-line bg-surface/60">
      <div className="shell flex flex-col gap-6 py-7 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
          <span className="mono-meta text-[9.5px] uppercase tracking-[0.16em]">
            Shipped for
          </span>
          {CLIENTS.map((client) => (
            <span
              key={client}
              className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#4f4f49]"
            >
              {client}
            </span>
          ))}
        </div>

        <p className="max-w-[46ch] text-[13px] leading-relaxed text-muted md:text-right">
          “They built and scaled our platform with flawless transactions.”
          <span className="text-ink"> — Zakwan Kadva, GrabPDF</span>
        </p>
      </div>
    </section>
  );
}
