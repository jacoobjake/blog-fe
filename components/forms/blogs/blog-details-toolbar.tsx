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
      <OpenEditorButton slug={blog.slug} />
      {canManage && (
        <DeleteBlogButton
          slug={blog.slug}
          title={blog.title}
          redirectTo="/admin/blogs"
        />
      )}
      <Button type="submit" form={FORM_ID} isDisabled={!canManage}>
        Save changes
      </Button>
    </>
  );
}

export { FORM_ID as BLOG_DETAILS_FORM_ID };
