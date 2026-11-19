const METRICS = [
  { value: "40+", label: "Products shipped" },
  { value: "14 days", label: "From kickoff to live agent" },
  { value: "99.9%", label: "Platform uptime" },
  { value: "30+", label: "Languages supported" },
];

export default function Metrics() {
  return (
    <section className="border-y border-line bg-surface/70 py-12 md:py-16">
      <div className="shell grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
        {METRICS.map((metric) => (
          <div key={metric.label}>
            <p className="text-[clamp(2rem,3.4vw,2.75rem)] leading-none tracking-[-0.04em]">
              {metric.value}
            </p>
            <p className="mt-3 max-w-[22ch] text-[14.5px] leading-snug text-muted">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
