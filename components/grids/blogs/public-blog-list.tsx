"use client";

import { BlogCard, FeaturedBlogCard } from "@/components/blogs/public/blog-card";
import { BLOG_PAGE_SIZE, type BlogIndexCopy } from "@/constants/blog";
import { blogQueryKeys } from "@/hooks/blogs";
import { blogApi } from "@/lib/apis";
import { parseTagsInput, toLikePattern } from "@/lib/utils/blog-filters";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { PublicBlogCardSkeleton } from "./public-blog-list-skeleton";

const GRID_CLASS = "grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6";

/**
 * One stream of published posts, newest first. With no search or tag active,
 * the newest post is featured above the grid.
 */
export default function PublicBlogList({ copy }: { copy: BlogIndexCopy }) {
  const searchParams = useSearchParams();
  const title = searchParams.get("title") ?? "";
  const tag = searchParams.get("tag") ?? "";
  const isFiltered = Boolean(title || tag);

  const filters = useMemo(
    () => ({ title: toLikePattern(title), tags: parseTagsInput(tag) }),
    [title, tag],
  );

  const { data, isPending, isError, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: [...blogQueryKeys.publicAll, "stream", filters],
      initialPageParam: 1,
      queryFn: ({ pageParam }) =>
        blogApi.listPublicBlogs({
          first: BLOG_PAGE_SIZE,
          page: pageParam,
          title: filters.title,
          tags: filters.tags,
          orderBy: [{ column: "created_at", order: "DESC" }],
        }),
      getNextPageParam: (last) =>
        last.paginatorInfo.hasMorePages ? last.paginatorInfo.currentPage + 1 : undefined,
    });

  if (isPending) {
    return (
      <div className={GRID_CLASS} aria-busy="true" aria-label="Loading posts">
        {Array.from({ length: 6 }).map((_, index) => (
          <PublicBlogCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p role="alert" className="m-0 text-text-secondary">
        Posts couldn&apos;t be loaded. Please try again later.
      </p>
    );
  }

  const posts = data.pages.flatMap((page) => page.data);

  if (posts.length === 0) {
    return (
      <p className="m-0 text-lg text-text-secondary">
        {isFiltered ? copy.noMatchLabel : copy.emptyLabel}
      </p>
    );
  }

  const featured = isFiltered ? undefined : posts[0];
  const rest = featured ? posts.slice(1) : posts;

  return (
    <div className="flex flex-col gap-12">
      {featured && <FeaturedBlogCard blog={featured} />}
      {rest.length > 0 && (
        <div className={GRID_CLASS}>
          {rest.map((blog) => (
            <BlogCard key={blog.slug} blog={blog} />
          ))}
        </div>
      )}
      {hasNextPage && (
        <button
          type="button"
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          className="h-14 w-full rounded-full border border-border-strong bg-surface text-base font-semibold text-foreground transition-colors hover:bg-surface-secondary disabled:opacity-60"
        >
          {isFetchingNextPage ? "Loading…" : copy.loadMoreLabel}
        </button>
      )}
    </div>
  );
}
