import { BlogList } from "@/components/datatables/blogs";
import { AdminPage } from "@/components/ui/containers";
import { LinkButton } from "@/components/ui/nav";
import { FiPlus } from "react-icons/fi";

export default function AdminBlogsPage() {
  return (
    <AdminPage title="Blogs">
      <LinkButton href="/admin/editor/blogs" data-slot="extra-actions">
        <FiPlus aria-hidden="true" />
        New blog
      </LinkButton>
      <BlogList />
    </AdminPage>
  );
}
