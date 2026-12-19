import ManagementPanel from "../../../components/management-panel";
import DashboardSection from "../../../components/dashboard-section";

export default async function SuperAdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  if (section === "announcements" || section === "events") {
    return <ManagementPanel role="super-admin" section={section} />;
  }

  if (section === "users") {
    return <ManagementPanel role="super-admin" section="students" />;
  }

  return <DashboardSection role="super-admin" section={section} />;
}
