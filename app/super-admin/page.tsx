import DashboardShell from "../../components/dashboard-shell";
import DashboardOverview from "../../components/dashboard-overview";

export default function SuperAdminDashboard() {
  return (
    <DashboardShell role="super-admin">
      <DashboardOverview role="super-admin" />
    </DashboardShell>
  );
}
