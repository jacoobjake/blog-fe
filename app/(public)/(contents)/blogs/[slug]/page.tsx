import { BlogCard } from "@/components/blogs/public/blog-card";
import BlogPostFooter from "@/components/blogs/public/blog-post-footer";
import ReadingProgress from "@/components/blogs/public/reading-progress";
import { BlogContentViewer } from "@/components/editors/blog-editor";
import { SITE } from "@/constants";
import { BLOG_POST } from "@/constants/blog";
import { getServerBlogApi } from "@/lib/apis/server";
import { resolveMediaUrl } from "@/lib/utils/media-url";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";

export const revalidate = 3600;

const MORE_COUNT = 3;
const COLUMN_CLASS = "mx-auto w-full max-w-[720px] px-4 sm:px-8";

type Props = { params: Promise<{ slug: string }> };

/** Cached for the render, so the metadata and the page share one request. */
const getPost = cache(async (slug: string) => {
  const blogApi = await getServerBlogApi({ forwardCookies: false });
  return blogApi.getPublicBlog(slug);
});

export async function generateStaticParams() {
  const blogApi = await getServerBlogApi({ forwardCookies: false });
  let page = 1;
  let hasMorePages = true;
  const blogSlugs = new Set<string>();

  while (hasMorePages) {
    const data = await blogApi.listPublicBlogSlugs({ first: 10000, page });

    data.data.forEach((blog) => blogSlugs.add(blog.slug));

    hasMorePages = data.paginatorInfo.hasMorePages ?? false;
    page++;
  }

  return Array.from(blogSlugs).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getPost(slug);
  if (!blog) return {};

  const path = `/blogs/${slug}`;
  const heroImage = resolveMediaUrl(blog.hero_asset?.media?.share_image);

  return {
    title: `${blog.title} | ${SITE.name}`,
    // null leaves the tag out; undefined would show the site's own description.
    description: blog.description || null,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: SITE.name,
      title: blog.title,
      url: path,
      images: heroImage ?? SITE.shareImage,
    },
  };
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const blogApi = await getServerBlogApi({ forwardCookies: false });

  const [blog, timeline, latest] = await Promise.all([
    getPost(slug),
    blogApi.listPublicBlogTimeline(),
    blogApi.listPublicBlogs({
      first: MORE_COUNT + 1,
      page: 1,
      orderBy: [{ column: "created_at", order: "DESC" }],
    }),
  ]);

  if (!blog) {
    notFound();
  }

  // Oldest first, so "previous" is the older post and "next" the newer one.
  const index = timeline.findIndex((post) => post.slug === slug);
  const previous = index > 0 ? timeline[index - 1] : undefined;
  const next = index >= 0 ? timeline[index + 1] : undefined;
  const more = latest.data.filter((post) => post.slug !== slug).slice(0, MORE_COUNT);

  return (
    <main className="flex w-full flex-col gap-10 pb-18 pt-4">
      <ReadingProgress />
      <article className="flex flex-col gap-10">
        <div className={COLUMN_CLASS}>
          <Link
            href="/blogs"
            className="mb-4.5 inline-block text-[15px] font-semibold text-accent-strong no-underline"
          >
            <span aria-hidden="true">← </span>
            {BLOG_POST.backLabel}
          </Link>
          <BlogContentViewer blog={blog} />
        </div>
        <div className={COLUMN_CLASS}>
          <BlogPostFooter blog={blog} previous={previous} next={next} copy={BLOG_POST} />
        </div>
      </article>

      <section
        aria-labelledby="explore-heading"
        className="mx-auto flex w-full max-w-[1040px] flex-col gap-5 px-4 pt-6 sm:px-8"
      >
        <h2 id="explore-heading" className="m-0 font-serif text-3xl font-semibold">
          {BLOG_POST.exploreTitle}
        </h2>
        {more.length > 0 && (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
            {more.map((post) => (
              <BlogCard key={post.slug} blog={post} compact />
            ))}
          </div>
        )}
        <nav aria-label="Site sections" className="flex flex-wrap gap-4">
          {BLOG_POST.exploreLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex flex-[1_1_240px] items-center justify-between gap-4 rounded-[20px] border border-border bg-surface px-5.5 py-5 text-foreground no-underline hover:border-border-secondary"
            >
              <span className="flex flex-col gap-1">
                <span className="text-[17px] font-semibold">{link.label}</span>
                <span className="text-sm text-muted">{link.description}</span>
              </span>
              <span aria-hidden="true" className="text-xl text-accent-strong">→</span>
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
