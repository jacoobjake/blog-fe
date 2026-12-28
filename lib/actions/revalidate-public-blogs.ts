"use server";

import { revalidatePath } from "next/cache";

/** Refreshes every cached post, as posts link to each other, and the blog list. */
export async function revalidatePublicBlogs() {
  revalidatePath("/blogs");
  revalidatePath("/(public)/(contents)/blogs/[slug]", "page");
}
