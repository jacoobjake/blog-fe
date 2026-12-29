import OpenEditorButton from "@/components/editors/open-editor-btn";
import type { Blog } from "@/lib/types";
import { dateToDatetimeString } from "@/lib/utils";
import { getBlogAuthorName } from "@/lib/utils/blog-author";
import Link from "next/link";
import type { ReactNode } from "react";
import BlogStatusChip from "./blog-status-chip";

type BlogCardProps = {
  blog: Pick<
    Blog,
    "slug" | "title" | "is_published" | "updated_at" | "author_profile"
  > & { tags?: Blog["tags"] };
  showTags?: boolean;
  /** Extra buttons after "Open editor". */
  actions?: ReactNode;
};

/** A post as a card: stacked on phones, one row on desktop. */
export default function BlogCard({
  blog,
  showTags = false,
  actions,
}: BlogCardProps) {
  const authorName = getBlogAuthorName(blog);

  return (
    <article className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-[22px] border border-border bg-surface py-4 pl-[18px] pr-3.5 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:gap-x-4 lg:gap-y-0.5 lg:py-3.5 lg:pl-6 lg:pr-4">
      <Link
        href={`/admin/blogs/${blog.slug}`}
        className="min-w-0 self-start break-words text-[17px] font-bold leading-snug text-foreground no-underline hover:text-accent-strong lg:text-lg"
      >
        {blog.title}
      </Link>
      <div className="justify-self-end self-start lg:row-span-2 lg:self-center">
        <BlogStatusChip isPublished={blog.is_published} />
      </div>
      <div className="min-w-0 text-sm text-muted lg:col-start-1 lg:row-start-2 lg:text-[15px]">
        {showTags && blog.tags && blog.tags.length > 0 && (
          <p className="break-words">
            {blog.tags.map((tag) => tag.name).join(", ")}
          </p>
        )}
        <p>
          {authorName && (
            <span className="max-lg:hidden">{authorName} · </span>
          )}
          Updated{" "}
          <span className="whitespace-nowrap max-[359px]:whitespace-normal">
            {dateToDatetimeString(blog.updated_at)}
          </span>
        </p>
      </div>
      <div className="flex gap-2 justify-self-end lg:col-start-3 lg:row-span-2 lg:row-start-1">
        <OpenEditorButton slug={blog.slug} />
        {actions}
      </div>
    </article>
  );
}
