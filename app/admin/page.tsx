import DashboardShell from "../../components/dashboard-shell";
import DashboardOverview from "../../components/dashboard-overview";

export default function AdminDashboard() {
  return (
    <DashboardShell role="admin">
      <DashboardOverview role="admin" />
    </DashboardShell>
  );
}
