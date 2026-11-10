import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Cloud,
  Code2,
  Layers,
  PenTool,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Waveform from "@/components/ui/Waveform";

function Tags({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className={`rounded-full border px-2.5 py-[3px] font-mono text-[10px] tracking-[0.03em] ${
            dark
              ? "border-white/12 bg-white/[0.04] text-white/55"
              : "border-line bg-paper text-muted"
          }`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function TileHeader({
  index,
  icon,
  dark = false,
}: {
  index: string;
  icon: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex items-start justify-between">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-[11px] border ${
          dark
            ? "border-white/12 bg-white/[0.05] text-[var(--accent-soft)]"
            : "border-line bg-paper text-ink"
        }`}
      >
        {icon}
      </span>
      <span
        className={`font-mono text-[10px] tracking-[0.1em] ${
          dark ? "text-white/30" : "text-[#b4b2a7]"
        }`}
      >
        {index}
      </span>
    </div>
  );
}

function ServiceTile({
  index,
  icon,
  title,
  description,
  tags,
  className,
  tone = "surface",
}: {
  index: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  tags: string[];
  className?: string;
  tone?: "surface" | "soft";
}) {
  return (
    <article
      className={`bento bento-lift group flex min-h-[208px] flex-col justify-between gap-8 p-6 md:p-7 ${
        tone === "soft" ? "bento-soft" : ""
      } ${className ?? ""}`}
    >
      <TileHeader index={index} icon={icon} />
      <div>
        <h3 className="display-3">{title}</h3>
        <p className="mt-2 max-w-[38ch] text-[13.5px] leading-relaxed text-muted">
          {description}
        </p>
        <div className="mt-5">
          <Tags items={tags} />
        </div>
      </div>
    </article>
  );
}

export default function Capabilities() {
  return (
    <section id="capabilities" className="section scroll-mt-24">
      <div className="shell">
        <SectionHeading
          index="01"
          label="Capabilities"
          title={
            <>
              One team for the whole
              <br className="hidden sm:block" /> product.
            </>
          }
          description="Strategy, interface design, engineering and the AI layer — handled in one engagement instead of four vendors."
        />

        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {/* Flagship tile */}
          <Reveal className="col-span-12 lg:col-span-7 lg:row-span-2">
            <article className="bento bento-ink grain bento-lift group flex h-full min-h-[440px] flex-col justify-between gap-8 p-6 md:p-8">
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/60">
                  <span className="h-1 w-1 rounded-full bg-[var(--accent-soft)]" />
                  Flagship
                </span>
                <span className="font-mono text-[10px] tracking-[0.1em] text-white/25">
                  01
                </span>
              </div>

              <div>
                <h3 className="display-2 max-w-[16ch] text-paper">
                  AI agents that take real actions.
                </h3>
                <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-white/50">
                  Voice and text agents that answer, qualify, book and escalate
                  — connected to your calendar, CRM and knowledge base. Every
                  call transcribed, scored and logged.
                </p>
              </div>

              {/* Mini architecture diagram */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-tile border border-white/10 bg-white/[0.03] p-4">
                <div className="space-y-1.5">
                  {["Inbound call", "WhatsApp", "Web form"].map((channel) => (
                    <div
                      key={channel}
                      className="flex items-center justify-between rounded-md border border-white/10  px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/50"
                    >
                      {channel}
                      <span className="h-1 w-1 rounded-full bg-white/25" />
                    </div>
                  ))}
                </div>

                <div className="flex flex-col items-center gap-2 px-1 text-[#c9beff]/80">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.35" />
                    <path d="M12 7.5l1 3.5 3.5 1-3.5 1-1 3.5-1-3.5L7.5 12l3.5-1 1-3.5z" fill="currentColor" />
                  </svg>
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/40">
                    Aria
                  </span>
                  <Waveform bars={6} className="h-4 w-8" />
                </div>

                <div className="space-y-1.5">
                  {["Calendar", "CRM", "Your docs"].map((target) => (
                    <div
                      key={target}
                      className="flex items-center justify-between rounded-md border border-white/10 px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/50"
                    >
                      {target}
                      <span className="h-1 w-1 rounded-full bg-[#c9beff]/60" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-5">
                <Tags items={["Voice", "LLM", "RAG", "Workflows"]} dark />
                <Link
                  href="/ai-calling-agent"
                  className="group/link inline-flex items-center gap-2 text-[13px] text-paper"
                >
                  <span className="link-line">See the calling agent</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-500 ease-smooth group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-6 lg:col-span-5" delay={60}>
            <ServiceTile
              index="02"
              icon={<Code2 size={16} />}
              title="Product engineering"
              description="Web apps and internal tools engineered for scale — typed end to end, tested, and fast under load."
              tags={["Next.js", "TypeScript", "Postgres"]}
              className="h-full"
            />
          </Reveal>

          <Reveal className="col-span-12 md:col-span-6 lg:col-span-5" delay={120}>
            <ServiceTile
              index="03"
              icon={<Layers size={16} />}
              title="SaaS platforms"
              description="Multi-tenant products with billing, roles and audit trails — ready for your first thousand customers."
              tags={["Multi-tenant", "Billing", "Auth"]}
              tone="soft"
              className="h-full"
            />
          </Reveal>

          <Reveal className="col-span-12 md:col-span-4" delay={60}>
            <ServiceTile
              index="04"
              icon={<PenTool size={16} />}
              title="Interface design"
              description="Design systems and interfaces that make complex software feel obvious."
              tags={["Design systems", "Prototypes"]}
              className="h-full min-h-[190px]"
            />
          </Reveal>

          <Reveal className="col-span-12 md:col-span-4" delay={120}>
            <ServiceTile
              index="05"
              icon={<Cloud size={16} />}
              title="Cloud & DevOps"
              description="Deployments, observability and cost control from day one."
              tags={["AWS", "Vercel", "CI/CD"]}
              tone="soft"
              className="h-full min-h-[190px]"
            />
          </Reveal>

          <Reveal className="col-span-12 md:col-span-4" delay={180}>
            <ServiceTile
              index="06"
              icon={<BarChart3 size={16} />}
              title="Growth & analytics"
              description="Instrumentation that shows what users actually do — then iterates on it."
              tags={["Events", "Dashboards", "SEO"]}
              className="h-full min-h-[190px]"
            />
          </Reveal>
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-6 text-[13px] text-muted">
          <Sparkles size={13} className="text-accent" />
          <span>Not sure where to start?</span>
          <Link href="/#contact" className="link-line text-ink">
            Send us the problem statement
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
