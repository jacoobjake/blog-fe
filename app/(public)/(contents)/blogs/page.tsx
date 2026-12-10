import BlogSearch from "@/components/blogs/public/blog-search";
import BlogStartBanner from "@/components/blogs/public/blog-start-banner";
import BlogTagChips from "@/components/blogs/public/blog-tag-chips";
import PublicBlogList from "@/components/grids/blogs/public-blog-list";
import { BLOG_INDEX } from "@/constants/blog";
import { Suspense } from "react";

const SECTION_CLASS = "mx-auto w-full max-w-[1200px] px-4 sm:px-8";

export default function BlogIndex() {
  const { eyebrow, title, intro, searchLabel, allTagsLabel, startBanner } = BLOG_INDEX;

  return (
    <main className="flex w-full flex-col gap-12 pb-18 pt-6">
      <section className={SECTION_CLASS}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5">
            <p className="m-0 text-sm font-semibold uppercase tracking-[.12em] text-accent-strong">
              {eyebrow}
            </p>
            <h1 className="m-0 font-serif text-[clamp(40px,5vw,60px)] font-bold leading-[1.08]">
              {title}
            </h1>
            <p className="m-0 max-w-[600px] text-[19px] leading-[1.6] text-text-secondary">
              {intro}
            </p>
          </div>
          {/* useSearchParams needs a Suspense boundary for static rendering. */}
          <Suspense>
            <BlogSearch label={searchLabel} />
          </Suspense>
        </div>
      </section>

      <section className={SECTION_CLASS}>
        <Suspense>
          <BlogTagChips allLabel={allTagsLabel} />
        </Suspense>
      </section>

      <section className={SECTION_CLASS}>
        <Suspense>
          <PublicBlogList copy={BLOG_INDEX} />
        </Suspense>
      </section>

      <section className={SECTION_CLASS}>
        <BlogStartBanner content={startBanner} />
      </section>
    </main>
  );
}
