import { Suspense } from "react";
import ManagementPanel from "../../../components/management-panel";
import DashboardSection from "../../../components/dashboard-section";

async function SuperAdminSectionContent({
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

export default function SuperAdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  return (
    <Suspense
      fallback={<div className="p-6">Loading Super Admin section...</div>}
    >
      <SuperAdminSectionContent params={params} />
    </Suspense>
  );
}
