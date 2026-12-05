import type { MetadataRoute } from "next";
import { SERVICES, PRODUCTS, site } from "@/config/site";
import { POSTS } from "@/content/posts";

/**
 * Dynamic sitemap. Every indexable route is listed explicitly — service and
 * product slugs come from the site config, blog posts from the content layer,
 * so adding a page there adds it here automatically.
 *
 * `lastModified` is a fixed date for static routes and the post date for
 * articles, keeping the generated file stable between builds.
 */
const STATIC_LAST_MODIFIED = new Date("2026-02-01");

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;

  const staticRoutes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/products", changeFrequency: "monthly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/team", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  ];

  const serviceRoutes = SERVICES.map((service) => ({
    path: `/services/${service.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const productRoutes = PRODUCTS.map((product) => ({
    path: `/products/${product.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const postRoutes = POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [
    ...[...staticRoutes, ...serviceRoutes, ...productRoutes].map((route) => ({
      url: url(route.path),
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...postRoutes.map((route) => ({
      url: url(route.path),
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
  ];
}
