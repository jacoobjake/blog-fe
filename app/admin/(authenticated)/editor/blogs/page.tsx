import BlogEditor from "@/components/editors/blog-editor";
import { getServerApi } from "@/lib/apis/server";
import { isEditorOrigin } from "@/lib/editors/editor-links";
import { getCurrentUserAuthorProfile } from "@/lib/utils/default-author-profile";
import { notFound } from "next/navigation";

export default async function BlogEditorPage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string; from?: string }>;
}) {
  const { slug, from } = await searchParams;
  const api = await getServerApi();
  let blog;
  let defaultAuthorProfile = null;

  if (slug) {
    blog = await api.blogs.getBlog(slug);
    if (!blog) notFound();
  }

  if (!blog?.author_profile) {
    defaultAuthorProfile = await getCurrentUserAuthorProfile(api);
  }

  return (
    <BlogEditor
      blog={blog}
      defaultAuthorProfile={defaultAuthorProfile}
      from={isEditorOrigin(from) ? from : "blogs"}
    />
  );
}
