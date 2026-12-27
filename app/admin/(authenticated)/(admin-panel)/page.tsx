import AdminDashboardContent, {
  DashboardLinks,
} from "@/components/dashboard/admin-dashboard-content";
import { AdminPage } from "@/components/ui/containers";

export default function AdminDashboard() {
  return (
    <AdminPage title="Dashboard">
      <div data-slot="extra-actions" className="hidden gap-2.5 lg:flex">
        <DashboardLinks />
      </div>
      <AdminDashboardContent />
    </AdminPage>
  );
}
