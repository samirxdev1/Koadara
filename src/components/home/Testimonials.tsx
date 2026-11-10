import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { LogoMark } from "@/components/ui/Logo";

const TESTIMONIALS = [
  {
    quote:
      "Kodeara built and scaled our platform with flawless transactions. The experience is seamless and our sales have grown with it.",
    name: "Zakwan Kadva",
    role: "CEO, GrabPDF",
    company: "GrabPDF",
  },
  {
    quote:
      "They didn't just build a website; they built a scalable e-commerce engine for us.",
    name: "Sneha Patel",
    role: "Marketing Director, SportZY",
    company: "SportZY",
  },
  {
    quote:
      "Their attention to detail and product mindset is genuinely unmatched.",
    name: "Amit Desai",
    role: "CEO, TechFlow",
    company: "TechFlow",
  },
  {
    quote:
      "Delivered exactly what they promised, on time, and the quality of the code was excellent.",
    name: "Priya Singh",
    role: "Operations, CloudSync",
    company: "CloudSync",
  },
  {
    quote:
      "The AI integration they built for our platform has been running flawlessly.",
    name: "Vikram Mehta",
    role: "Product Manager, Innovate AI",
    company: "Innovate AI",
  },
  {
    quote:
      "Communicative, proactive, and they actually care whether the business works.",
    name: "Neha Gupta",
    role: "Founder, StyleConnect",
    company: "StyleConnect",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

function QuoteCard({
  quote,
  name,
  role,
  className,
  featured = false,
}: {
  quote: string;
  name: string;
  role: string;
  className?: string;
  featured?: boolean;
}) {
  if (featured) {
    return (
      <article
        className={`bento bento-ink grain bento-lift flex h-full flex-col justify-between p-6 md:p-8 ${className ?? ""}`}
      >
        <div className="flex items-center justify-between">
          <LogoMark size={18} className="text-[var(--accent-soft)]" />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/30">
            Client note
          </span>
        </div>
        <blockquote className="mt-10">
          <p className="text-[clamp(1.3rem,2vw,1.75rem)] leading-[1.28] tracking-[-0.03em] text-paper">
            “{quote}”
          </p>
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 font-mono text-[10px] text-white/70">
            {initials(name)}
          </span>
          <div>
            <p className="text-[13px] text-white/85">{name}</p>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/35">
              {role}
            </p>
          </div>
        </figcaption>
      </article>
    );
  }

  return (
    <article
      className={`bento bento-lift group flex h-full flex-col justify-between gap-6 p-5 md:p-6 ${className ?? ""}`}
    >
      <p className="text-[13.5px] leading-relaxed text-[#3f3f39]">“{quote}”</p>
      <figcaption className="flex items-center gap-2.5 border-t border-line pt-4">
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-paper font-mono text-[9px] text-muted">
          {initials(name)}
        </span>
        <div className="leading-tight">
          <p className="text-[12px] text-ink">{name}</p>
          <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted">
            {role}
          </p>
        </div>
      </figcaption>
    </article>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section scroll-mt-24 border-t border-line"
    >
      <div className="shell">
        <SectionHeading
          index="05"
          label="Clients"
          title="The work speaks. So do they."
          description="A short list of the people who let us build the thing that runs their business."
        />

        <div className="grid grid-cols-12 gap-3 md:gap-4">
          <Reveal className="col-span-12 md:col-span-6">
            <QuoteCard {...TESTIMONIALS[0]} featured />
          </Reveal>

          <div className="col-span-12 grid gap-3 md:col-span-6 md:grid-rows-2 md:gap-4">
            <Reveal className="h-full" delay={60}>
              <QuoteCard {...TESTIMONIALS[1]} className="h-full" />
            </Reveal>
            <Reveal className="h-full" delay={120}>
              <QuoteCard {...TESTIMONIALS[2]} className="h-full" />
            </Reveal>
          </div>

          {TESTIMONIALS.slice(3).map((item, i) => (
            <Reveal
              key={item.name}
              className="col-span-12 sm:col-span-6 md:col-span-4"
              delay={i * 60}
            >
              <QuoteCard {...item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
