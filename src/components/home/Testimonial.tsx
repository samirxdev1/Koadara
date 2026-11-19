export default function Testimonial() {
  return (
    <section className="py-16 md:py-24">
      <div className="shell">
        <div className="max-w-[860px]">
          <p className="text-[13px] uppercase tracking-[0.14em] text-muted">
            Client note
          </p>
          <blockquote className="mt-5 text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.3] tracking-[-0.03em]">
            “Kodeara built and scaled our platform with flawless transactions.
            The experience is seamless and our sales have grown with it.”
          </blockquote>
          <div className="mt-8 flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-[13px] text-muted">
              ZK
            </span>
            <div>
              <p className="text-[15.5px]">Zakwan Kadva</p>
              <p className="mt-0.5 text-[13.5px] text-muted">CEO, GrabPDF</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
