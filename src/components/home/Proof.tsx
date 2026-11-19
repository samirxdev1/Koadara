const CLIENTS = ["GrabPDF", "SportZY", "TechFlow", "CloudSync", "StyleConnect"];

export default function Proof() {
  return (
    <section className="border-b border-line bg-surface/70">
      <div className="shell flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="text-[13px] text-muted">Shipped for teams at</span>
          {CLIENTS.map((client) => (
            <span key={client} className="text-[15.5px] tracking-[-0.01em] text-ink/75">
              {client}
            </span>
          ))}
        </div>

        <p className="max-w-[42ch] text-[15px] leading-relaxed text-muted md:text-right">
          “They built and scaled our platform with flawless transactions.”
          <span className="text-ink"> — Zakwan Kadva, GrabPDF</span>
        </p>
      </div>
    </section>
  );
}
