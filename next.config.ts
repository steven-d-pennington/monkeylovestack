import type { NextConfig } from "next";
import factory from "./factory.json";
import { isIndexable } from "./src/lib/indexable";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
];

// Until launch, and on every non-production Vercel deployment after it (previews, the review address),
// every response tells search engines to stay away (src/lib/indexable.ts).
const indexable = isIndexable(factory.launched, process.env.VERCEL_ENV);
const prelaunchHeaders = indexable
  ? []
  : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Kept from the old site: the apex domain redirects to www. /workflows is retired (brief decision 8).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "monkeylovestack.com" }],
        destination: "https://www.monkeylovestack.com/:path*",
        permanent: true,
      },
      // After launch, production *.vercel.app addresses send visitors and crawlers to the real domain.
      ...(indexable
        ? [
            {
              source: "/:path*",
              has: [{ type: "host" as const, value: "(?<sub>.*)\\.vercel\\.app" }],
              destination: "https://www.monkeylovestack.com/:path*",
              permanent: true,
            },
          ]
        : []),
      { source: "/workflows", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [...securityHeaders, ...prelaunchHeaders],
      },
      // Stack's 3D model rarely changes; let browsers keep it for a day.
      {
        source: "/brand/stack.glb",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
