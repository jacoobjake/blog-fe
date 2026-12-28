"use client";

import { blogEditorHref } from "@/lib/editors/editor-links";
import BlogCard from "@/components/blogs/blog-card";
import { LinkButton } from "@/components/ui/nav";
import { useAdminDashboardData } from "@/hooks/blogs";
import { Skeleton } from "@heroui/react";
import { FiPlus } from "react-icons/fi";

const STAT_CARD_CLASS =
  "min-w-0 rounded-[22px] border border-border bg-surface p-3.5 lg:px-6.5 lg:py-5.5";

export function DashboardLinks() {
  return (
    <>
      <LinkButton
        href="/admin/blogs"
        variant="outline"
        className="max-lg:order-last max-lg:w-full"
      >
        Manage blogs
      </LinkButton>
      <LinkButton
        href={blogEditorHref({ from: "dashboard" })}
        className="max-lg:w-full"
      >
        <FiPlus aria-hidden="true" />
        New blog
      </LinkButton>
    </>
  );
}

function AdminDashboardSkeleton() {
  return (
    <div
      className="skeleton--shimmer relative flex flex-col overflow-hidden gap-5 lg:gap-7"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      <div className="grid grid-cols-3 gap-2.5 lg:gap-5">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className={STAT_CARD_CLASS}>
            <Skeleton
              animationType="none"
              className="h-5 w-full max-w-24 rounded-md"
            />
            <Skeleton
              animationType="none"
              className="mt-2 h-9 w-12 rounded-md"
            />
          </div>
        ))}
      </div>
      <Skeleton animationType="none" className="h-7 w-44 rounded-md" />
      <div className="flex flex-col gap-3.5">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton
            key={index}
            animationType="none"
            className="h-24 w-full rounded-[22px] lg:h-[76px]"
          />
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboardContent() {
  const { data, isLoading } = useAdminDashboardData();

  if (isLoading || !data) {
    return <AdminDashboardSkeleton />;
  }

  const stats = [
    { label: "Total", value: data.total },
    { label: "Published", value: data.published },
    { label: "Drafts", value: data.drafts },
  ];

  return (
    <div className="flex flex-col gap-5 lg:gap-7">
      <dl className="grid grid-cols-3 gap-2.5 lg:gap-5">
        {stats.map((stat) => (
          <div key={stat.label} className={STAT_CARD_CLASS}>
            <dt className="text-sm text-muted lg:text-[15px]">
              {stat.label}
              {stat.label === "Total" && (
                <span className="max-lg:sr-only"> blogs</span>
              )}
            </dt>
            <dd className="mt-1 font-serif text-[32px] font-bold leading-[1.1] lg:text-[44px]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-2 gap-2.5 lg:hidden">
        <DashboardLinks />
      </div>

      <section className="flex flex-col gap-3.5">
        <h2 className="font-serif text-2xl font-semibold">Recently updated</h2>
        {data.recent.length === 0 ? (
          <p className="text-muted">No blogs yet. Create your first post.</p>
        ) : (
          data.recent.map((blog) => <BlogCard key={blog.slug} blog={blog} />)
        )}
      </section>
    </div>
  );
}
