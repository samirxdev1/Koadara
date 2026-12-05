import type { Metadata } from "next";
import Link from "next/link";
import { CTA, site, whatsappHref } from "@/config/site";
import { POSTS } from "@/content/posts";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graph } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import { ArrowUpRight, Whatsapp } from "@/components/icons";
import { formatPostDate } from "@/lib/format";

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Blog", href: "/blog" },
];

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Plain notes on websites, software and AI automation from Kodeara — written for business owners deciding what to build and what to buy.",
  path: "/blog",
  eyebrow: "Blog",
  keywords: [
    "AI automation agency India",
    "website development company in Gujarat",
    "WhatsApp automation for business",
  ],
});

export default function BlogIndexPage() {
  const WA = whatsappHref(`Hi ${site.name}, I'd like to talk about a project.`);
  const [lead, ...rest] = POSTS;

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(breadcrumbs))} />

      <PageHero
        eyebrow="Blog"
        title="Notes from the build."
        lede="Short, practical writing on websites, software and AI automation — for business owners deciding what to build, what to buy, and what to leave alone."
        breadcrumbs={breadcrumbs}
        actions={
          <>
            <Link href={CTA.primary.href} className="btn btn-primary">
              {CTA.primary.label}
              <ArrowUpRight size={15} />
            </Link>
            <a
              href={WA ?? CTA.primary.href}
              {...(WA ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="btn btn-ghost"
            >
              <Whatsapp size={16} />
              Chat on WhatsApp
            </a>
          </>
        }
      />

      <section className="section border-t border-border">
        <div className="shell">
          {/* lead post */}
          {lead ? (
            <Reveal className="mb-6">
              <Link
                href={`/blog/${lead.slug}`}
                className="card card-lift group grid gap-8 p-6 md:p-9 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-14"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="label text-text">Latest</span>
                    <span className="chip">{lead.category}</span>
                  </div>
                  <h2 className="display-2 mt-5 max-w-[22ch]">{lead.title}</h2>
                  <p className="mt-4 max-w-[52ch] text-[14px] leading-relaxed text-muted">
                    {lead.description}
                  </p>
                </div>
                <div className="flex items-end justify-between gap-6 lg:flex-col lg:items-end lg:gap-4">
                  <span className="mono">
                    {formatPostDate(lead.date)} · {lead.readingMinutes} min read
                  </span>
                  <span className="arrow-chip">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ) : null}

          {/* remaining posts */}
          <ul className="border-t border-border">
            {rest.map((post, index) => (
              <Reveal key={post.slug} as="li" delay={index * 50}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-4 border-b border-border py-7 md:grid-cols-[1fr_auto] md:items-center md:gap-10"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="mono">{post.category}</span>
                      <span className="mono">
                        {formatPostDate(post.date)} · {post.readingMinutes} min
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-[clamp(1.25rem,2.4vw,1.8rem)] leading-tight tracking-[-0.03em] transition-transform duration-500 ease-smooth group-hover:translate-x-1">
                      {post.title}
                    </h2>
                    <p className="mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-muted">
                      {post.description}
                    </p>
                  </div>
                  <span className="arrow-chip md:ml-0">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-6">
            <p className="mono">
              Explore{" "}
              <Link href="/services" className="link-line text-text">
                services
              </Link>{" "}
              and{" "}
              <Link href="/products" className="link-line text-text">
                products
              </Link>{" "}
              · or{" "}
              <Link href="/contact" className="link-line text-text">
                book a free consultation
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Reading is good. Shipping is better."
        description="Tell us what you are planning. We will reply with the right questions and an honest view on whether it is worth building."
      />
    </>
  );
}
