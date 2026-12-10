import type { BlogPostCopy } from "@/constants/blog";
import type { Blog } from "@/lib/types";
import Link from "next/link";

type Neighbour = Pick<Blog, "slug" | "title">;

const TAG_CLASS =
  "rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground no-underline hover:border-border-strong";
const NEIGHBOUR_CLASS =
  "flex flex-[1_1_240px] flex-col gap-1 rounded-[20px] border border-border bg-surface px-5.5 py-5 text-foreground no-underline hover:border-border-strong";

/** Tags, author card and previous/next links below a post. */
export default function BlogPostFooter({
  blog,
  previous,
  next,
  copy,
}: {
  blog: Blog;
  previous?: Neighbour;
  next?: Neighbour;
  copy: BlogPostCopy;
}) {
  const author = blog.author_profile;

  return (
    <footer className="flex flex-col gap-7 border-t border-border pt-7">
      {blog.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {blog.tags.map((tag) => (
            <Link
              key={tag.name}
              href={`/blogs?tag=${encodeURIComponent(tag.name)}`}
              className={TAG_CLASS}
            >
              {tag.name}
            </Link>
          ))}
        </div>
      )}

      {author && (
        <div className="flex items-start gap-4.5 rounded-3xl border border-border bg-surface p-6">
          <div
            aria-hidden="true"
            className="flex size-16 shrink-0 items-center justify-center rounded-full bg-potato text-[22px] font-bold text-highlight-foreground"
          >
            {author.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-lg font-bold">Written by {author.name}</span>
            {author.bio && (
              <span className="text-base leading-[1.6] text-text-secondary">
                {author.bio}
              </span>
            )}
          </div>
        </div>
      )}

      {(previous || next) && (
        <nav aria-label="More posts" className="flex flex-wrap gap-4">
          {previous && (
            <Link href={`/blogs/${previous.slug}`} rel="prev" className={NEIGHBOUR_CLASS}>
              <span className="text-sm text-text-secondary">
                <span aria-hidden="true">← </span>
                {copy.previousLabel}
              </span>
              <span className="text-[17px] font-semibold">{previous.title}</span>
            </Link>
          )}
          {next && (
            <Link
              href={`/blogs/${next.slug}`}
              rel="next"
              className={`${NEIGHBOUR_CLASS} text-right`}
            >
              <span className="text-sm text-text-secondary">
                {copy.nextLabel}
                <span aria-hidden="true"> →</span>
              </span>
              <span className="text-[17px] font-semibold">{next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </footer>
  );
}
