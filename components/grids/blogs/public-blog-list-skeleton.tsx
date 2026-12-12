"use client";

import { Skeleton } from "@heroui/react";

export function PublicBlogCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-surface">
      <Skeleton className="h-[190px] w-full rounded-none" />
      <div className="space-y-3 px-6 pb-6.5 pt-5.5">
        <Skeleton className="h-3 w-20 rounded-md" />
        <Skeleton className="h-6 w-4/5 rounded-md" />
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-2/3 rounded-md" />
        <Skeleton className="h-3 w-24 rounded-md" />
      </div>
    </div>
  );
}
