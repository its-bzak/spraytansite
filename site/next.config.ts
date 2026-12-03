import type { NextConfig } from "next";

// Without the production origin, canonical URLs, social previews, the sitemap
// and search data all point at localhost. Fail Cloudflare Workers Builds
// (which set WORKERS_CI=1) instead. Locally, `npm run deploy` reads it from
// .env.production.local; see README.md.
if (process.env.WORKERS_CI === "1" && !process.env.NEXT_PUBLIC_SITE_URL) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL must be set as a build variable for Cloudflare builds (see .env.example).",
  );
}

// No initOpenNextCloudflareForDev(): nothing calls getCloudflareContext(), so
// `next dev` needs no Cloudflare bindings. Add it if code ever reads a binding.
const nextConfig: NextConfig = {};

export default nextConfig;
