import type { StoryOpening as StoryOpeningContent } from "@/constants/story";
import Link from "next/link";
import PhotoStack from "./photo-stack";

export default function StoryOpening({
  content,
}: {
  content: StoryOpeningContent;
}) {
  const { eyebrow, title, intro, primaryLink, secondaryLink, photos } = content;

  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 pb-14 pt-6 sm:px-8">
      <div className="flex flex-wrap items-center gap-14 rounded-[36px] bg-warm p-6 text-warm-foreground sm:p-14">
        <div className="flex min-w-0 flex-[999_1_440px] flex-col gap-4.5">
          <p className="m-0 text-sm font-semibold uppercase tracking-[.12em] text-rust">
            {eyebrow}
          </p>
          <h1 className="m-0 font-serif text-[clamp(42px,5vw,64px)] font-bold leading-[1.06]">
            {title}
          </h1>
          <p className="m-0 max-w-[520px] text-[19px] leading-[1.65] text-warm-foreground/80">
            {intro}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-3">
            <a
              href={primaryLink.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-warm-foreground px-5.5 py-3.5 font-semibold text-warm no-underline"
            >
              {primaryLink.label} <span aria-hidden="true">↓</span>
            </a>
            <Link
              href={secondaryLink.href}
              className="inline-flex min-h-11 items-center rounded-full bg-surface px-5.5 py-3.5 font-semibold text-foreground no-underline"
            >
              {secondaryLink.label}
            </Link>
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_360px] justify-center">
          <PhotoStack photos={photos} />
        </div>
      </div>
    </section>
  );
}
