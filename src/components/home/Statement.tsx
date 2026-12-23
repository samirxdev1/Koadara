export default function Statement() {
  return (
    <section className="border-y border-border bg-surface py-16 md:py-24">
      <div className="shell grid grid-cols-12 gap-6">
        <p className="label col-span-12 md:col-span-3">What we build</p>
        <p data-statement className="col-span-12 max-w-[25ch] font-display text-[clamp(2rem,4.6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.05em] md:col-span-9">
          Useful software and AI that make everyday business work simpler.
        </p>
      </div>
    </section>
  );
}
