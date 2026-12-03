import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Every page except /video is prerendered at build time and nothing
 * revalidates, so the read-only static-assets cache is enough: no R2 bucket,
 * KV namespace or queue. If a page ever adds `revalidate`, switch to the R2
 * incremental cache (https://opennext.js.org/cloudflare/caching).
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
