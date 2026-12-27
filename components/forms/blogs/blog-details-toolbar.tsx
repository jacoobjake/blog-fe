"use client";

import DeleteBlogButton from "@/components/blogs/delete-blog-button";
import OpenEditorButton from "@/components/editors/open-editor-btn";
import { useAuth } from "@/hooks/auth";
import { Blog } from "@/lib/types";
import { canManageBlog } from "@/lib/utils/blog-permissions";
import { Button } from "@heroui/react";

const FORM_ID = "blog-details-form";

type BlogDetailsToolbarProps = {
  blog: Blog;
};

export default function BlogDetailsToolbar({ blog }: BlogDetailsToolbarProps) {
  const { user } = useAuth();
  const canManage = canManageBlog(user, blog);

  return (
    <>
      <OpenEditorButton
        slug={blog.slug}
        showLabel
        className="hidden lg:inline-flex"
      />
      {canManage && (
        <DeleteBlogButton
          slug={blog.slug}
          title={blog.title}
          redirectTo="/admin/blogs"
          showLabel
        />
      )}
      <Button
        type="submit"
        form={FORM_ID}
        isDisabled={!canManage}
        className="h-11 flex-1 px-5 text-[15px] font-semibold md:h-11 md:flex-none"
      >
        Save changes
      </Button>
    </>
  );
}

export { FORM_ID as BLOG_DETAILS_FORM_ID };
