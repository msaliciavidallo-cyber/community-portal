import Link from "next/link";
import { demoAnnouncements, demoEvents, demoUsers } from "../lib/demo-data";

type Role = "student" | "admin" | "super-admin";

function DashboardIcon({ name }: { name: string }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  const icons: Record<string, React.ReactNode> = {
    announcements: (
      <>
        <path d="M3 11v2a1 1 0 0 0 1 1h2l9 5V5l-9 5H4a1 1 0 0 0-1 1Z" />
        <path d="M6 14l2 6h3l-2-5" />
        <path d="M19 9a5 5 0 0 1 0 6" />
      </>
    ),
    events: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
        <path d="M8 14h2M14 14h2M8 17h2" />
      </>
    ),
    students: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    published: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16 9" />
      </>
    ),
    accounts: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1" />
        <path d="M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };

  return <svg {...common}>{icons[name] ?? icons.accounts}</svg>;
}

export default function DashboardOverview({ role }: { role: Role }) {
  const isStudent = role === "student";
  const isAdmin = role === "admin";
  const title = isStudent
    ? "Welcome to your dashboard"
    : isAdmin
      ? "Administrative Overview"
      : "System Overview";

  const stats = isStudent
    ? [
        {
          label: "Announcements",
          value: demoAnnouncements.length,
          icon: "announcements",
        },
        { label: "Upcoming Events", value: demoEvents.length, icon: "events" },
        { label: "Account Status", value: "Active", icon: "published" },
      ]
    : isAdmin
      ? [
          {
            label: "Students",
            value: demoUsers.filter((u) => u.role === "student").length,
            icon: "🎓",
          },
          {
            label: "Announcements",
            value: demoAnnouncements.length,
            icon: "📢",
          },
          { label: "Events", value: demoEvents.length, icon: "📅" },
          {
            label: "Published",
            value: demoAnnouncements.filter((a) => a.status === "Published")
              .length,
            icon: "✓",
          },
        ]
      : [
          { label: "Total Accounts", value: demoUsers.length, icon: "👥" },
          {
            label: "Students",
            value: demoUsers.filter((u) => u.role === "student").length,
            icon: "🎓",
          },
          {
            label: "Staff Admins",
            value: demoUsers.filter((u) => u.role === "admin").length,
            icon: "🛡️",
          },
          { label: "Events", value: demoEvents.length, icon: "📅" },
        ];

  return (
    <div className="space-y-8">
      {/* WELCOME */}
      <section>
        <p className="text-sm font-semibold text-primary">
          SORSOGON STATE UNIVERSITY - BULAN CAMPUS
        </p>

        <h2 className="mt-2 text-3xl font-extrabold">{title}</h2>

        <p className="mt-2 text-sm text-secondary">
          {isStudent
            ? "Stay connected with your campus community and keep updated with important information."
            : isAdmin
              ? "Manage campus information and keep the student community informed."
              : "Monitor the demonstration system and its administrative resources."}
        </p>
      </section>

      {/* STATISTICS */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-secondary">{stat.label}</p>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <DashboardIcon name={stat.icon} />
              </div>
            </div>

            <p className="mt-5 text-3xl font-extrabold">{stat.value}</p>

            <p className="mt-2 text-xs text-muted">Demonstration data</p>
          </article>
        ))}
      </section>

      {/* ANNOUNCEMENTS */}
      <section className="rounded-2xl border border-border bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold">Latest Announcements</h3>

            <p className="mt-1 text-xs text-secondary">
              Important campus information and updates.
            </p>
          </div>

          {isStudent && (
            <Link
              href="/student/announcements"
              className="text-sm font-semibold text-primary"
            >
              View all →
            </Link>
          )}

          {isAdmin && (
            <Link
              href="/admin/announcements"
              className="text-sm font-semibold text-primary"
            >
              Manage →
            </Link>
          )}

          {role === "super-admin" && (
            <Link
              href="/super-admin/announcements"
              className="text-sm font-semibold text-primary"
            >
              Manage →
            </Link>
          )}
        </div>

        <div className="mt-6 space-y-4">
          {demoAnnouncements.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-border bg-background p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                  {item.category}
                </span>

                <span className="text-xs text-muted">{item.date}</span>
              </div>

              <h4 className="mt-4 font-bold">{item.title}</h4>

              <p className="mt-2 text-sm leading-6 text-secondary">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section>
        <div className="mb-5">
          <h3 className="text-lg font-bold">Upcoming Campus Events</h3>

          <p className="mt-1 text-xs text-secondary">
            Explore activities and university programs.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {demoEvents.map((event) => (
            <article
              key={event.id}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <DashboardIcon name="events" />
              </div>
              <p className="mt-4 text-xs font-semibold text-primary">
                {event.category}
              </p>

              <h4 className="mt-2 font-bold">{event.title}</h4>

              <p className="mt-3 text-sm text-secondary">{event.date}</p>

              <p className="mt-2 flex items-center gap-2 text-xs text-muted">
                <DashboardIcon name="location" />
                {event.location}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* DEMO NOTICE */}
      <div className="rounded-xl border border-primary/20 bg-primary-soft p-5">
        <p className="text-sm font-bold text-primary">
          Demonstration Environment
        </p>

        <p className="mt-2 text-xs leading-6 text-foreground">
          The information displayed is sample data for the Community Portal
          demonstration. Changes are not connected to a permanent database.
        </p>
      </div>
    </div>
  );
}
