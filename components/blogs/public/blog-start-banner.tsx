import type { BlogIndexCopy } from "@/constants/blog";
import { cn } from "@heroui/styles";
import Link from "next/link";
import { CARD_HOVER_CLASS } from "./blog-card";

/** Points first-time readers at the story page. */
export default function BlogStartBanner({
  content,
}: {
  content: BlogIndexCopy["startBanner"];
}) {
  return (
    <Link
      href={content.href}
      className={cn(
        "flex flex-wrap items-center gap-6 rounded-[28px] bg-potato px-6 py-8 text-highlight-foreground no-underline sm:px-10",
        CARD_HOVER_CLASS,
      )}
    >
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
        <p className="m-0 text-sm font-semibold uppercase tracking-[.12em]">
          {content.eyebrow}
        </p>
        <span className="font-serif text-[clamp(24px,3vw,30px)] font-semibold">
          {content.title}
        </span>
      </div>
      <span className="rounded-full bg-highlight-foreground px-5.5 py-3.5 font-semibold text-potato">
        {content.cta} <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
