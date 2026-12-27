import { ChangePasswordForm } from "@/components/forms/auth";
import { FORM_CARD_CLASS } from "@/components/forms/fields/field-styles";
import { AdminPage } from "@/components/ui/containers";
import { getServerApi } from "@/lib/apis/server";

export default async function AdminProfilePage() {
  const api = await getServerApi();
  const user = await api.auth.me();

  return (
    <AdminPage title="Profile">
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_2fr]">
        <div className="min-w-0 rounded-[22px] border border-border bg-surface p-[18px] lg:p-7">
          <p className="break-words text-[17px] font-bold">{user.name}</p>
          <p className="mt-0.5 break-words text-[15px] text-muted">
            {user.email}
          </p>
        </div>
        <section className={FORM_CARD_CLASS}>
          <h2 className="font-serif text-2xl font-semibold">Change password</h2>
          <ChangePasswordForm />
        </section>
      </div>
    </AdminPage>
  );
}
