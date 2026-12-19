import DashboardShell from "./dashboard-shell";

type Role = "student" | "admin" | "super-admin";

const sectionDetails: Record<string, { title: string; description: string }> = {
  announcements: {
    title: "Announcements",
    description: "Campus notices and important updates.",
  },
  events: {
    title: "Campus Events",
    description: "University activities and upcoming programs.",
  },
  profile: {
    title: "My Profile",
    description: "Your demonstration account information.",
  },
  students: {
    title: "Student Management",
    description: "Review and manage demonstration student records.",
  },
  users: {
    title: "User Management",
    description: "Manage demonstration system accounts.",
  },
  settings: {
    title: "System Settings",
    description: "Community Portal configuration overview.",
  },
};

export default function DashboardSection({
  role,
  section,
}: {
  role: Role;
  section: string;
}) {
  const details = sectionDetails[section] ?? {
    title: "Dashboard Section",
    description: "Community Portal information.",
  };

  return (
    <DashboardShell role={role}>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold text-primary">COMMUNITY PORTAL</p>

          <h2 className="mt-2 text-3xl font-extrabold">{details.title}</h2>

          <p className="mt-2 text-sm text-secondary">{details.description}</p>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-soft text-2xl">
            {section === "announcements"
              ? "📢"
              : section === "events"
                ? "📅"
                : section === "profile"
                  ? "👤"
                  : section === "students" || section === "users"
                    ? "👥"
                    : "⚙️"}
          </div>

          <h3 className="mt-5 text-xl font-bold">{details.title}</h3>

          <p className="mt-3 max-w-xl text-sm leading-7 text-secondary">
            This section has been created successfully. Its management tools and
            interactive functions will be implemented in the next development
            phase.
          </p>

          <p className="mt-5 rounded-xl bg-primary-soft p-4 text-xs leading-6 text-primary">
            Demonstration mode: no permanent records are stored.
          </p>
        </div>
      </div>
    </DashboardShell>
  );
}
