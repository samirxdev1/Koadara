import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA, site, whatsappHref } from "@/config/site";
import { POST_SLUGS, getPost } from "@/content/posts";
import { formatPostDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import {
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  graph,
} from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ArticleBody from "@/components/blog/ArticleBody";
import FaqBlock from "@/components/sections/FaqBlock";
import CtaBand from "@/components/ui/CtaBand";
import { ArrowUpRight, Whatsapp } from "@/components/icons";

type Params = { slug: string };

export function generateStaticParams() {
  return POST_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return buildMetadata({
    title: post.metaTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    eyebrow: "Blog",
    keywords: post.keywords,
    type: "article",
    publishedTime: post.date,
  });
}

export default function BlogPostPage({ params }: { params: Params }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.metaTitle, href: `/blog/${post.slug}` },
  ];

  const WA = whatsappHref(`Hi ${site.name}, I read your article on ${post.title}.`);

  return (
    <>
      <JsonLd
        data={graph(
          articleSchema({
            title: post.title,
            description: post.description,
            slug: post.slug,
            date: post.date,
          }),
          faqSchema(post.faqs),
          breadcrumbSchema(breadcrumbs)
        )}
      />

      <PageHero
        eyebrow={`${post.category} · ${formatPostDate(post.date)}`}
        title={post.title}
        lede={post.description}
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
          <div className="grid grid-cols-12 gap-8 md:gap-12">
            <Reveal className="col-span-12 lg:col-span-4">
              <p className="mono">{post.readingMinutes} min read</p>
              <p className="mono mt-2">{formatPostDate(post.date)}</p>
              <p className="label mt-6">Written by the {site.name} team</p>
            </Reveal>
            <Reveal className="col-span-12 lg:col-span-8" delay={60}>
              <ArticleBody blocks={post.body} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Related ── */}
      <section className="section border-t border-border">
        <div className="shell">
          <Reveal className="mb-9 border-b border-border pb-7">
            <p className="label text-text">Related</p>
            <h2 className="display-2 mt-5 max-w-[20ch]">Where to go next.</h2>
          </Reveal>

          <ul className="border-t border-border">
            {post.related.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex min-h-[44px] items-center justify-between gap-4 border-b border-border py-5"
                >
                  <span className="font-display text-[17px] tracking-[-0.02em] transition-transform duration-500 ease-smooth group-hover:translate-x-1">
                    {item.label}
                  </span>
                  <span className="arrow-chip">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Reveal className="mt-6">
            <p className="mono">
              More notes in the{" "}
              <Link href="/blog" className="link-line text-text">
                blog
              </Link>{" "}
              · written in {site.region}, India.
            </p>
          </Reveal>
        </div>
      </section>

      <FaqBlock
        index="02"
        title="Questions on this topic."
        faqs={post.faqs}
      />

      <CtaBand
        title="Want this applied to your business?"
        description="Book a free consultation and we will look at your setup, not a template — then tell you plainly what is worth automating first."
      />
    </>
  );
}
