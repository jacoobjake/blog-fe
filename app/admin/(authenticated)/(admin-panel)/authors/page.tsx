import { AuthorList } from "@/components/datatables/authors";
import { AdminPage } from "@/components/ui/containers";
import { LinkButton } from "@/components/ui/nav";
import { getServerApi } from "@/lib/apis/server";
import { canManageAuthors } from "@/lib/utils/author-permissions";
import { redirect } from "next/navigation";
import { FiPlus } from "react-icons/fi";

export default async function AdminAuthorsPage() {
  const api = await getServerApi();
  const user = await api.auth.me();

  if (!canManageAuthors(user)) {
    redirect("/admin");
  }

  return (
    <AdminPage title="Authors">
      <LinkButton href="/admin/authors/create" data-slot="extra-actions">
        <FiPlus aria-hidden="true" />
        Create author
      </LinkButton>
      <AuthorList />
    </AdminPage>
  );
}
