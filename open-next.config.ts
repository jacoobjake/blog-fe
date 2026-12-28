import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";
import doShardedTagCache from "@opennextjs/cloudflare/overrides/tag-cache/do-sharded-tag-cache";

export default defineCloudflareConfig({
  // Stores the cached pages.
  incrementalCache: r2IncrementalCache,
  // Rebuilds pages that are older than their `revalidate` time.
  queue: doQueue,
  // Remembers which pages `revalidatePath` marked as outdated.
  tagCache: doShardedTagCache(),
});
