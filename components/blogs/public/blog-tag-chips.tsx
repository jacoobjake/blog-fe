"use client";

import { usePublicBlogTags } from "@/hooks/blogs";
import { cn } from "@heroui/styles";
import { Skeleton } from "@heroui/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const CHIP_CLASS =
  "rounded-full border px-3.5 py-2 text-sm font-medium no-underline transition-colors";

/** Tag filter as links, so a filtered list has its own URL. */
export default function BlogTagChips({ allLabel }: { allLabel: string }) {
  const { data: tags = [], isLoading } = usePublicBlogTags();
  const searchParams = useSearchParams();
  const active = searchParams.get("tag");

  if (isLoading) {
    return (
      <div className="flex flex-wrap gap-2" aria-busy="true" aria-label="Loading tags">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-9 w-20 rounded-full" />
        ))}
      </div>
    );
  }

  if (tags.length === 0) return null;

  const hrefFor = (tag?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tag) params.set("tag", tag);
    else params.delete("tag");
    const query = params.toString();
    return query ? `/blogs?${query}` : "/blogs";
  };

  const chip = (label: string, tag: string | undefined, isActive: boolean) => (
    <Link
      key={tag ?? ""}
      href={hrefFor(tag)}
      scroll={false}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        CHIP_CLASS,
        isActive
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-surface text-foreground hover:border-border-secondary",
      )}
    >
      {label}
    </Link>
  );

  return (
    <nav aria-label="Filter by tag" className="flex flex-wrap gap-2">
      {chip(allLabel, undefined, !active)}
      {tags.map((tag) => chip(tag.name, tag.name, active === tag.name))}
    </nav>
  );
}
