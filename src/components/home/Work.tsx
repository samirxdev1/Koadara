import Link from "next/link";
import { CTA } from "@/config/site";
import { ArrowUpRight } from "@/components/icons";
import { LogoMark } from "@/components/ui/Logo";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";

/**
 * Selected work.
 *
 * TODO(content): these four are our own in-house builds and are described
 * factually today. Replace with verified client case studies — real names,
 * scope and outcomes — once we have written permission to publish them.
 * No metric is claimed here until it can be evidenced.
 */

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
        tone === "dark" ? "border-white/10 bg-[#101214]" : "border-border bg-bg"
      }`}
    >
      <div
        className={`flex items-center gap-2 border-b px-3 py-2 ${
          tone === "dark" ? "border-white/10" : "border-border bg-surface"
        }`}
      >
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
          <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
          <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
        </span>
        <span
          className={`mx-auto rounded-sm px-6 py-0.5 font-mono text-[8.5px] tracking-[0.04em] ${
            tone === "dark" ? "bg-white/[0.05] text-white/35" : "bg-soft text-muted"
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
        <div className="flex flex-col items-center gap-2 rounded-md border border-border bg-surface py-2">
          <LogoMark size={11} className="text-text" />
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1 w-4 rounded-full ${i === 0 ? "bg-text/70" : "bg-border-strong"}`}
            />
          ))}
        </div>
        <div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium tracking-[-0.01em]">
                Document library
              </p>
              <p className="mono text-[8px] uppercase">Digital products</p>
            </div>
            <span className="rounded-full bg-text px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.08em] text-bg">
              New
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {["Notes", "Bundle", "Templates", "Guides", "Pro pack", "Kit"].map(
              (item, i) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-[7px] border border-border bg-surface"
                >
                  <div
                    className="h-9 border-b border-border"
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
                      <span className="text-text">₹299</span>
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
    {
      name: "Aero Glide 02",
      price: "₹4,899",
      tint: "linear-gradient(150deg,#e7e5da,#f6f5ef)",
    },
    {
      name: "Court Low",
      price: "₹3,299",
      tint: "linear-gradient(150deg,#e2e6e0,#f4f5ef)",
    },
  ];

  return (
    <BrowserFrame url="sportzy.com">
      <div className="grid grid-cols-[1.1fr_1fr] gap-3">
        <div className="grid grid-rows-2 gap-2">
          {products.map((product, i) => (
            <div
              key={product.name}
              className="flex items-center gap-2.5 rounded-lg border border-border bg-surface p-2"
            >
              <span
                className="relative h-11 w-12 shrink-0 overflow-hidden rounded-md border border-border"
                style={{ background: product.tint }}
              >
                <span className="absolute -inset-x-2 top-1/2 h-[1px] rotate-[-24deg] bg-text/15" />
                <span className="absolute bottom-1 right-1.5 font-mono text-[8px] text-text/25">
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
              {["bg-text", "bg-[#ddd9cc]", "bg-[#b9c3b2]"].map((c) => (
                <span
                  key={c}
                  className={`h-2.5 w-2.5 rounded-full border border-border ${c}`}
                />
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between rounded-full bg-text px-2.5 py-1.5">
              <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-bg">
                Add to bag
              </span>
              <span className="text-[8px] text-bg">→</span>
            </div>
            <p className="mt-1.5 font-mono text-[6.5px] uppercase tracking-[0.08em] text-muted">
              Shipping · returns · tracking
            </p>
          </div>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-border pt-2 font-mono text-[7px] uppercase tracking-[0.1em] text-muted">
        <span>Storefront · inventory · email flows</span>
        <span className="text-text">Shop the drop →</span>
      </div>
    </BrowserFrame>
  );
}

function AriaPreview() {
  return (
    <BrowserFrame url="samirxdev.com" tone="dark">
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-accent-soft">
          <LogoMark size={10} />
        </span>
        <div className="leading-none">
          <p className="text-[9.5px] text-white/80">Aria</p>
          <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.1em] text-white/35">
            Portfolio agent · online
          </p>
        </div>
        <span className="ml-auto text-accent-soft/70">
          <svg
            width="30"
            height="14"
            viewBox="0 0 30 14"
            fill="none"
            aria-hidden="true"
          >
            {[6, 12, 8, 14, 5].map((h, i) => (
              <rect
                key={i}
                x={i * 6}
                y={(14 - h) / 2}
                width="2"
                height={h}
                rx="1"
                fill="currentColor"
              />
            ))}
          </svg>
        </span>
      </div>
      <div className="mt-2.5 space-y-1.5">
        <p className="max-w-[85%] rounded-lg rounded-tl-sm bg-white/[0.06] px-2.5 py-1.5 text-[9px] leading-snug text-white/70">
          I&apos;m Aria. Ask me about Samir&apos;s work, stack or availability.
        </p>
        <p className="ml-auto max-w-[75%] rounded-lg rounded-tr-sm bg-bg px-2.5 py-1.5 text-[9px] leading-snug text-text">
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
        <span className="ml-auto h-1 w-1 rounded-full bg-accent-soft" />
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
    note: "Storefront, instant delivery and an admin panel for publishing",
  },
  {
    title: "SportZY",
    subtitle: "Sports e-commerce",
    year: "2024",
    tags: ["React", "Admin panel", "Resend"],
    preview: <SportzyPreview />,
    span: "lg:col-span-5",
    note: "Catalogue, inventory and transactional email",
  },
  {
    title: "Samirxdev",
    subtitle: "Portfolio with an AI agent",
    year: "2025",
    tags: ["Next.js", "Voice", "LLM"],
    preview: <AriaPreview />,
    span: "lg:col-span-5",
    note: "An agent that answers questions on the developer's behalf",
  },
];

export default function Work() {
  return (
    <section id="work" className="section scroll-mt-24 border-t border-border">
      <div className="shell">
        <SectionHead
          index="04"
          label="Selected work"
          title="Built, shipped and still running."
          description="Products in production today — including the AI agents running behind them. Case studies are shared on request."
          action={
            <Link href={CTA.primary.href} className="link-line text-[13px] text-text">
              Ask for the case studies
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
              <article className="card card-lift group flex h-full flex-col">
                <div className="relative flex flex-1 items-center overflow-hidden border-b border-border bg-soft/50 p-4 md:p-6">
                  <div className="grid-dots pointer-events-none absolute inset-0 opacity-50" />
                  <div data-work-preview className="relative w-full transition-transform duration-700 ease-smooth group-hover:scale-[1.015]">
                    {project.preview}
                  </div>
                </div>

                <div className="flex items-end justify-between gap-4 p-5 md:p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-[17px] tracking-[-0.02em]">
                        {project.title}
                      </h3>
                      <span className="mono">{project.year}</span>
                    </div>
                    <p className="mt-1 text-[13px] text-muted">{project.subtitle}</p>
                    <p className="mono mt-3 uppercase">{project.note}</p>
                  </div>
                  <div className="hidden shrink-0 flex-col items-end gap-1.5 sm:flex">
                    {project.tags.map((tag) => (
                      <span key={tag} className="mono uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* In-house build — smaller, rebalances the grid */}
          <Reveal className="col-span-12 lg:col-span-7" delay={70}>
            <div className="card card-ink card-grain flex h-full flex-col justify-between gap-10 p-6 md:flex-row md:items-end md:p-8">
              <div className="max-w-[38ch]">
                <span className="label text-white/50">In-house · 2025</span>
                <h3 className="display-3 mt-4 text-bg">
                  The design system this page runs on.
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">
                  A token-driven system — colour, type, spacing and motion —
                  shared across every page we ship, so a redesign stays a
                  one-file change.
                </p>
              </div>
              <Link
                href="/about"
                className="btn btn-outline-ink btn-sm shrink-0"
              >
                About Kodeara
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
