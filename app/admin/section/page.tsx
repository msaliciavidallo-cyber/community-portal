import ManagementPanel from "../../../components/management-panel";
import DashboardSection from "../../../components/dashboard-section";

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  if (
    section === "announcements" ||
    section === "events" ||
    section === "students"
  ) {
    return <ManagementPanel role="admin" section={section} />;
  }

  return <DashboardSection role="admin" section={section} />;
}
