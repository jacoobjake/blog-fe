"use client";

import BlogStatusChip from "@/components/blogs/blog-status-chip";
import OpenEditorButton from "@/components/editors/open-editor-btn";
import { BlogDetailsForm } from "@/components/forms/blogs";
import { ClientDateTime } from "@/components/ui/client-datetime";
import { useAuth } from "@/hooks/auth";
import { useInvalidateBlogs } from "@/hooks/blogs";
import { blogApi } from "@/lib/apis";
import type { UpdateBlogMetadataDto } from "@/lib/schemas/blog";
import { Blog } from "@/lib/types";
import { canManageBlog } from "@/lib/utils/blog-permissions";
import { refreshPublicBlogs } from "@/lib/utils/refresh-public-blogs";
import { toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { BLOG_DETAILS_FORM_ID } from "./blog-details-toolbar";

type BlogDetailsPageContentProps = {
  blog: Blog;
  defaultAuthorProfileId?: number;
};

export default function BlogDetailsPageContent({
  blog,
  defaultAuthorProfileId,
}: BlogDetailsPageContentProps) {
  const router = useRouter();
  const { user } = useAuth();
  const invalidateBlogs = useInvalidateBlogs();
  const canManage = canManageBlog(user, blog);

  const handleSubmit = async (data: UpdateBlogMetadataDto) => {
    const result = await blogApi.updateBlog(blog.slug, data);
    invalidateBlogs();
    toast.success("Blog updated successfully.");

    if (result.slug !== blog.slug) {
      router.replace(`/admin/blogs/${result.slug}`);
    }
    refreshPublicBlogs({ slug: result.slug, previousSlug: blog.slug });
  };

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[2fr_1fr] lg:gap-6">
      <div className="flex flex-col gap-5 lg:order-last">
        <BlogMeta blog={blog} />
        <OpenEditorButton
          slug={blog.slug}
          showLabel
          className="w-full lg:hidden"
        />
      </div>
      <BlogDetailsForm
        blog={blog}
        defaultAuthorProfileId={defaultAuthorProfileId}
        formId={BLOG_DETAILS_FORM_ID}
        onSubmit={handleSubmit}
        readOnly={!canManage}
      />
    </div>
  );
}

function BlogMeta({ blog }: { blog: Blog }) {
  const items = [
    { label: "Created by", value: blog.created_by?.name },
    { label: "Created", value: <ClientDateTime date={blog.created_at} /> },
    { label: "Last updated by", value: blog.updated_by?.name },
    { label: "Updated", value: <ClientDateTime date={blog.updated_at} /> },
  ].filter((item) => item.value);

  return (
    <div className="flex items-start gap-4 lg:flex-col lg:gap-4.5 lg:rounded-[22px] lg:border lg:border-border lg:bg-surface lg:p-6">
      <BlogStatusChip isPublished={blog.is_published} />
      <dl className="flex min-w-0 flex-col gap-1 text-sm lg:gap-3.5 lg:text-[15px]">
        {items.map((item) => (
          <div key={item.label} className="flex flex-wrap gap-x-1.5 lg:flex-col">
            <dt className="text-muted">{item.label}</dt>
            <dd className="min-w-0 break-words font-semibold">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
