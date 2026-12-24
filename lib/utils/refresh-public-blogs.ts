import { revalidatePublicBlogs } from "@/lib/actions";

/**
 * Refreshes the public pages after a post changes, without holding up the caller.
 *
 * Next.js also reloads the page you are on, so navigate away from an old slug first.
 */
export function refreshPublicBlogs(
  options: Parameters<typeof revalidatePublicBlogs>[0],
) {
  revalidatePublicBlogs(options).catch((error) => {
    console.error("Failed to refresh the public blog pages:", error);
  });
}
