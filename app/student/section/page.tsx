import ManagementPanel from "../../../components/management-panel";
import DashboardSection from "../../../components/dashboard-section";

export default async function StudentSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  if (section === "announcements" || section === "events") {
    return <ManagementPanel role="student" section={section} />;
  }

  return <DashboardSection role="student" section={section} />;
}
