import type { Metadata } from "next";
import { site } from "@/config/site";

/** Build the generated Open Graph image URL for a page. */
export function ogImageUrl({
  title,
  eyebrow,
}: {
  title: string;
  eyebrow?: string;
}) {
  const params = new URLSearchParams({ t: title });
  if (eyebrow) params.set("e", eyebrow);
  return `/api/og?${params.toString()}`;
}

type BuildMetadataArgs = {
  title: string;
  description: string;
  /** Route path, e.g. "/services/ai-automation". */
  path: string;
  /** Short eyebrow shown on the generated OG card (defaults to the site name). */
  eyebrow?: string;
  keywords?: string[];
  /** Set for article-type pages. */
  type?: "website" | "article";
  publishedTime?: string;
};

/**
 * Build a complete Metadata object: unique title, description, canonical URL,
 * Open Graph and Twitter card — plus a per-page generated OG image.
 *
 * Title and description lengths are asserted during development so they can
 * never silently drift past the 60 / 155 character limits.
 */
export function buildMetadata({
  title,
  description,
  path,
  eyebrow,
  keywords,
  type = "website",
  publishedTime,
}: BuildMetadataArgs): Metadata {
  if (process.env.NODE_ENV !== "production") {
    if (title.length > 60) {
      console.warn(`[seo] title ${title.length}/60 chars on ${path}: "${title}"`);
    }
    if (description.length > 155) {
      console.warn(
        `[seo] description ${description.length}/155 chars on ${path}`
      );
    }
  }

  const url = `${site.url}${path === "/" ? "" : path}`;
  const image = {
    url: ogImageUrl({ title, eyebrow: eyebrow ?? site.name }),
    width: 1200,
    height: 630,
    alt: `${title} — ${site.name}`,
  };

  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      ...(publishedTime ? { publishedTime } : {}),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
