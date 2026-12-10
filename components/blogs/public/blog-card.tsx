import { BlogCardThumbnail } from "@/components/grids/blogs/blog-card-thumbnail";
import type { Blog } from "@/lib/types";
import { dateToDateString } from "@/lib/utils";
import { cn } from "@heroui/styles";
import Link from "next/link";

export const CARD_HOVER_CLASS =
  "motion-safe:transition-[transform,box-shadow] motion-safe:duration-250 hover:shadow-[0_18px_36px_-20px_rgba(22,26,19,.45)] motion-safe:hover:-translate-y-[3px]";

/** First tag as the card's category line, or nothing for untagged posts. */
function CategoryLine({ blog, className }: { blog: Blog; className?: string }) {
  const tag = blog.tags?.[0]?.name;
  if (!tag) return null;

  return (
    <p
      className={cn(
        "m-0 text-[13px] font-bold uppercase tracking-[.12em] text-accent-strong",
        className,
      )}
    >
      {tag}
    </p>
  );
}

function DateLine({ blog, className }: { blog: Blog; className?: string }) {
  return (
    <p className={cn("m-0 text-sm text-text-secondary", className)}>
      <time dateTime={blog.created_at}>{dateToDateString(blog.created_at)}</time>
    </p>
  );
}

export function BlogCard({
  blog,
  compact = false,
}: {
  blog: Blog;
  /** Smaller image and type, for the "More stories" row on a post. */
  compact?: boolean;
}) {
  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className={cn(
        "flex flex-col overflow-hidden border border-border bg-surface text-foreground no-underline",
        compact ? "rounded-[22px]" : "rounded-3xl",
        CARD_HOVER_CLASS,
      )}
    >
      <div
        className={cn(
          "relative w-full shrink-0 bg-surface-secondary",
          compact ? "h-[150px]" : "h-[190px]",
        )}
      >
        <BlogCardThumbnail media={blog.hero_asset?.media} alt="" />
      </div>
      <div
        className={cn(
          "flex grow flex-col gap-2.5",
          compact ? "px-5.5 pb-6 pt-5" : "px-6 pb-6.5 pt-5.5",
        )}
      >
        {!compact && <CategoryLine blog={blog} />}
        <h3
          className={cn(
            "m-0 font-bold leading-[1.3]",
            compact ? "text-[19px]" : "text-[21px]",
          )}
        >
          {blog.title}
        </h3>
        {blog.description && (
          <p
            className={cn(
              "m-0 line-clamp-3 leading-[1.55] text-text-secondary",
              compact ? "text-[15px]" : "text-base",
            )}
          >
            {blog.description}
          </p>
        )}
        {!compact && <DateLine blog={blog} className="mt-auto pt-1.5" />}
      </div>
    </Link>
  );
}

export function FeaturedBlogCard({ blog }: { blog: Blog }) {
  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className={cn(
        "flex flex-wrap overflow-hidden rounded-[28px] border border-border bg-surface text-foreground no-underline",
        CARD_HOVER_CLASS,
      )}
    >
      <div className="relative min-h-[340px] flex-[1_1_520px] bg-surface-secondary">
        <div className="absolute inset-0">
          <BlogCardThumbnail media={blog.hero_asset?.media} alt="" />
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_380px] flex-col justify-center gap-3.5 p-6 sm:p-10">
        <p className="m-0 text-[13px] font-bold uppercase tracking-[.12em] text-accent-strong">
          Latest{blog.tags?.[0] ? ` · ${blog.tags[0].name}` : ""}
        </p>
        <h2 className="m-0 font-serif text-[clamp(28px,3vw,36px)] font-semibold leading-[1.15]">
          {blog.title}
        </h2>
        {blog.description && (
          <p className="m-0 text-[17px] leading-[1.6] text-text-secondary">
            {blog.description}
          </p>
        )}
        <DateLine blog={blog} className="text-[15px]" />
      </div>
    </Link>
  );
}
