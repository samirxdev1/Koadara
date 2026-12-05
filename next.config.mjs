/**
 * Host-level redirects + build flags.
 *
 * NOTE — this is the one file outside `src/config/site.ts` that references the
 * brand domain, because `next.config` cannot import a TypeScript module.
 * `NEXT_PUBLIC_SITE_DOMAIN` overrides it at build time; otherwise the fallback
 * below is used. Change one of those two values when the domain changes.
 */
const SITE_DOMAIN = process.env.NEXT_PUBLIC_SITE_DOMAIN ?? "kodeara.in";

/** true → the apex domain is canonical and `www.` redirects to it. */
const CANONICAL_HOST_WITHOUT_WWW = true;

const apex = SITE_DOMAIN.replace(/^www\./, "");
const www = `www.${apex}`;

const canonical = CANONICAL_HOST_WITHOUT_WWW ? apex : www;
const alias = CANONICAL_HOST_WITHOUT_WWW ? www : apex;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  async redirects() {
    return [
      {
        // Collapse the non-canonical host onto the canonical one, keeping the path.
        source: "/:path*",
        has: [{ type: "host", value: alias }],
        destination: `https://${canonical}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
