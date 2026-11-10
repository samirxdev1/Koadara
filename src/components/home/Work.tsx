import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { LogoMark } from "@/components/ui/Logo";

function BrowserFrame({
  url,
  children,
  tone = "light",
}: {
  url: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={`overflow-hidden rounded-[14px] border shadow-[0_18px_40px_-32px_rgba(13,14,15,0.55)] ${
        tone === "dark"
          ? "border-white/10 bg-[#101214]"
          : "border-line bg-paper"
      }`}
    >
      <div
        className={`flex items-center gap-2 border-b px-3 py-2 ${
          tone === "dark" ? "border-white/10" : "border-line bg-surface"
        }`}
      >
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d8d5ca]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#d8d5ca]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#d8d5ca]" />
        </span>
        <span
          className={`mx-auto rounded-sm px-6 py-0.5 font-mono text-[8.5px] tracking-[0.04em] ${
            tone === "dark"
              ? "bg-white/[0.05] text-white/35"
              : "bg-surface-2/70 text-muted"
          }`}
        >
          {url}
        </span>
      </div>
      <div className="p-3.5">{children}</div>
    </div>
  );
}

function GrabPdfPreview() {
  return (
    <BrowserFrame url="grabpdf.in">
      <div className="grid grid-cols-[34px_1fr] gap-3">
        <div className="flex flex-col items-center gap-2 rounded-md border border-line bg-surface py-2">
          <LogoMark size={11} className="text-ink" />
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1 w-4 rounded-full ${i === 0 ? "bg-ink/70" : "bg-line-strong"}`}
            />
          ))}
        </div>
        <div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium tracking-[-0.01em]">
                Document library
              </p>
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">
                12 products live
              </p>
            </div>
            <span className="rounded-full bg-ink px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.08em] text-paper">
              New
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {["Notes", "Bundle", "Templates", "Guides", "Pro pack", "Kit"].map(
              (item, i) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-[7px] border border-line bg-surface"
                >
                  <div
                    className="h-9 border-b border-line"
                    style={{
                      background:
                        i % 3 === 0
                          ? "linear-gradient(140deg,#e7e3f7,#f4f2ec 70%)"
                          : i % 3 === 1
                          ? "linear-gradient(140deg,#eceadf,#f7f6f1 70%)"
                          : "linear-gradient(140deg,#e3e8e4,#f4f4ee 70%)",
                    }}
                  />
                  <div className="px-1.5 py-1.5">
                    <p className="truncate text-[8px] font-medium">{item}</p>
                    <p className="mt-0.5 flex items-center justify-between font-mono text-[7px] text-muted">
                      PDF
                      <span className="text-ink">₹299</span>
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function SportzyPreview() {
  const products = [
    { name: "Aero Glide 02", price: "₹4,899", tint: "linear-gradient(150deg,#e7e5da,#f6f5ef)" },
    { name: "Court Low", price: "₹3,299", tint: "linear-gradient(150deg,#e2e6e0,#f4f5ef)" },
  ];

  return (
    <BrowserFrame url="sportzy.com">
      <div className="grid grid-cols-[1.1fr_1fr] gap-3">
        <div className="grid grid-rows-2 gap-2">
          {products.map((product, i) => (
            <div
              key={product.name}
              className="flex items-center gap-2.5 rounded-lg border border-line bg-surface p-2"
            >
              <span
                className="relative h-11 w-12 shrink-0 overflow-hidden rounded-md border border-line"
                style={{ background: product.tint }}
              >
                <span className="absolute -inset-x-2 top-1/2 h-[1px] rotate-[-24deg] bg-ink/15" />
                <span className="absolute bottom-1 right-1.5 font-mono text-[8px] text-ink/25">
                  0{i + 2}
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[8.5px] font-medium">
                  {product.name}
                </span>
                <span className="mt-0.5 block font-mono text-[7.5px] text-muted">
                  {product.price}
                </span>
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between py-0.5">
          <div>
            <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-muted">
              Running · Unisex
            </p>
            <p className="mt-1 text-[11.5px] font-medium leading-tight">
              Aero Glide 02
            </p>
            <p className="mt-1 font-mono text-[8.5px] text-muted">₹4,899</p>
            <div className="mt-1.5 flex gap-1">
              {["bg-ink", "bg-[#ddd9cc]", "bg-[#b9c3b2]"].map((c) => (
                <span
                  key={c}
                  className={`h-2.5 w-2.5 rounded-full border border-line ${c}`}
                />
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between rounded-full bg-ink px-2.5 py-1.5">
              <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-paper">
                Add to bag
              </span>
              <span className="text-[8px] text-paper">→</span>
            </div>
            <p className="mt-1.5 font-mono text-[6.5px] uppercase tracking-[0.08em] text-muted">
              Free shipping · 7-day returns
            </p>
          </div>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-line pt-2 font-mono text-[7px] uppercase tracking-[0.1em] text-muted">
        <span>New season · SS26</span>
        <span className="text-ink">Shop the drop →</span>
      </div>
    </BrowserFrame>
  );
}

function AriaPreview() {
  return (
    <BrowserFrame url="samirxdev.com" tone="dark">
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-[var(--accent-soft)]">
          <LogoMark size={10} />
        </span>
        <div className="leading-none">
          <p className="text-[9.5px] text-white/80">Aria</p>
          <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.1em] text-white/35">
            Portfolio agent · online
          </p>
        </div>
        <span className="ml-auto flex items-end gap-[2px] text-[#c9beff]/70">
          {[6, 12, 8, 14, 5].map((h, i) => (
            <span
              key={i}
              className="w-[2px] rounded-full bg-current"
              style={{ height: h }}
            />
          ))}
        </span>
      </div>
      <div className="mt-2.5 space-y-1.5">
        <p className="max-w-[85%] rounded-lg rounded-tl-sm bg-white/[0.06] px-2.5 py-1.5 text-[9px] leading-snug text-white/70">
          I&apos;m Aria. Ask me about Samir&apos;s work, stack or availability.
        </p>
        <p className="ml-auto max-w-[75%] rounded-lg rounded-tr-sm bg-paper px-2.5 py-1.5 text-[9px] leading-snug text-ink">
          Can he build a voice agent for a clinic?
        </p>
        <p className="max-w-[88%] rounded-lg rounded-tl-sm bg-white/[0.06] px-2.5 py-1.5 text-[9px] leading-snug text-white/70">
          Yes — appointment booking with calendar sync. Here are two recent
          builds.
        </p>
      </div>
      <div className="mt-2.5 flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1.5">
        <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-white/30">
          Ask anything…
        </span>
        <span className="ml-auto h-1 w-1 rounded-full bg-[var(--accent-soft)]" />
      </div>
    </BrowserFrame>
  );
}

function StudioPreview() {
  return (
    <BrowserFrame url="kodeara.in">
      <div className="grid grid-cols-[1.2fr_1fr] gap-3">
        <div className="rounded-lg border border-line bg-surface p-3">
          <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-muted">
            Type · Geist
          </p>
          <p className="mt-1 text-[42px] leading-none tracking-[-0.06em]">
            Aa
          </p>
          <div className="mt-2 flex items-center justify-between font-mono text-[7px] text-muted">
            <span>400 / 500 / 600</span>
            <span>−4%</span>
          </div>
          <div className="mt-2 h-px w-full bg-line" />
          <div className="mt-2 flex gap-1">
            {["#0D0E0F", "#F1F0EA", "#E9E7DE", "#5B3FE4"].map((c) => (
              <span
                key={c}
                className="h-4 flex-1 rounded-sm border border-line"
                style={{ background: c }}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="rounded-lg border border-line bg-surface p-2.5">
            <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-muted">
              Grid
            </p>
            <div className="mt-1.5 grid grid-cols-6 gap-[3px]">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2 rounded-[2px] ${
                    i % 7 === 0 ? "bg-ink/80" : "bg-surface-2"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-between rounded-lg border border-line bg-surface p-2.5">
            <p className="text-[9px] leading-tight tracking-[-0.01em]">
              AI products,
              <br />
              built to run.
            </p>
            <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted">
              Bento system
            </span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

const PROJECTS = [
  {
    title: "GrabPDF",
    subtitle: "Digital product store",
    year: "2024",
    tags: ["Next.js", "Supabase", "Razorpay"],
    preview: <GrabPdfPreview />,
    span: "lg:col-span-7",
    note: "12 products live · instant delivery",
  },
  {
    title: "SportZY",
    subtitle: "Sports e-commerce",
    year: "2024",
    tags: ["React", "Admin panel", "Resend"],
    preview: <SportzyPreview />,
    span: "lg:col-span-5",
    note: "Storefront, inventory & email flows",
  },
  {
    title: "Samirxdev",
    subtitle: "Portfolio with an AI agent",
    year: "2025",
    tags: ["Next.js", "Voice", "LLM"],
    preview: <AriaPreview />,
    span: "lg:col-span-5",
    note: "An agent that answers for the developer",
  },
  {
    title: "Kodeara",
    subtitle: "Studio site & design system",
    year: "2025",
    tags: ["Design system", "Next.js", "Motion"],
    preview: <StudioPreview />,
    span: "lg:col-span-7",
    note: "The system this page is built on",
  },
];

export default function Work() {
  return (
    <section id="work" className="section scroll-mt-24 border-t border-line">
      <div className="shell">
        <SectionHeading
          index="03"
          label="Selected work"
          title="Shipped, not shelved."
          description="Products in production, used by real customers — including the AI agents running behind them."
          action={
            <Link href="/#contact" className="link-line text-[13px] text-ink">
              Request the case studies
            </Link>
          }
        />

        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {PROJECTS.map((project, i) => (
            <Reveal
              key={project.title}
              className={`col-span-12 ${project.span}`}
              delay={(i % 2) * 70}
            >
              <article className="bento bento-lift group flex h-full flex-col overflow-hidden">
                <div className="relative flex flex-1 items-center overflow-hidden border-b border-line bg-surface-2/50 p-4 md:p-6">
                  <div className="dot-field pointer-events-none absolute inset-0 opacity-50" />
                  <div className="relative w-full transition-transform duration-700 ease-smooth group-hover:scale-[1.015]">
                    {project.preview}
                  </div>
                </div>

                <div className="flex items-end justify-between gap-4 p-5 md:p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-[17px] tracking-[-0.02em]">
                        {project.title}
                      </h3>
                      <span className="font-mono text-[10px] text-muted">
                        {project.year}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-muted">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#9c9a91]">
                      {project.note}
                    </p>
                  </div>
                  <div className="hidden shrink-0 flex-col items-end gap-1.5 sm:flex">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="mono-meta text-[10.5px] uppercase tracking-[0.12em]">
            40+ products shipped · 9 industries · 3 countries
          </p>
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 text-[13px] text-ink"
          >
            Start something similar
            <span className="arrow-chip !h-7 !w-7">
              <ArrowUpRight size={13} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
