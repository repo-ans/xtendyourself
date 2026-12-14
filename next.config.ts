import type { NextConfig } from "next";

// Netlify sets CONTEXT to "production" | "deploy-preview" | "branch-deploy".
// Anything that isn't a production build gets noindex'd (preview/branch URLs
// on *.netlify.app); the real production domain stays indexable.
const isProduction = process.env.CONTEXT ? process.env.CONTEXT === "production" : true;

// NODE_ENV is "production" for `next build`/`next start`, "development" for
// `next dev`. Distinct from isProduction above (which is about Netlify
// deploy context, not dev vs. build) — needed separately below so immutable
// caching never applies to `next dev`'s chunks, which reuse the same URL
// across edits and would otherwise get stuck cached forever in the browser.
const isBuiltForProduction = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
  images: {
    // Blog post cover images uploaded via the n8n workflow are public
    // Supabase Storage URLs, not local files.
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      // Long-cache immutable static assets (hashed build output + public
      // images) — production only; see isBuiltForProduction above.
      ...(isBuiltForProduction
        ? [
            {
              source: "/_next/static/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
            {
              source: "/images/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
          ]
        : []),
      // Non-production deploys (Netlify previews/branch deploys) must not be indexed.
      ...(isProduction
        ? []
        : [
            {
              source: "/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ]),
    ];
  },
  async redirects() {
    return [
      // Old WordPress feed URLs have no Next.js equivalent — send to home
      // rather than 404/soft-404.
      { source: "/feed", destination: "/", permanent: true },
      { source: "/feed/:path*", destination: "/", permanent: true },
      { source: "/comments/feed", destination: "/", permanent: true },
      // Standard WP admin/login paths shouldn't resolve on this site at all;
      // send them home instead of leaving a 404 for crawlers to index.
      { source: "/wp-admin/:path*", destination: "/", permanent: true },
      { source: "/wp-login.php", destination: "/", permanent: true },
      // The blog post slug used to say "gilbert-az" (the business is in Cave
      // Creek). Redirect the old URL so any existing links/search results
      // still resolve instead of 404ing.
      {
        source: "/the-environmentally-responsible-hair-salon-in-gilbert-az",
        destination: "/the-environmentally-responsible-hair-salon-in-cave-creek-az",
        permanent: true,
      },
      // This 2020 post (and its Ironwood Cancer Research Center reference) was
      // removed per client request. Send any old links/search results to the
      // blog listing instead of 404ing.
      {
        source: "/xtending-ourselves-for-a-good-cause",
        destination: "/about/beauty-blog",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
