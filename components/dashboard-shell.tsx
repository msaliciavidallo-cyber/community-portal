"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./theme-toggle";

type Role = "student" | "admin" | "super-admin";

interface DashboardShellProps {
  role: Role;
  children: ReactNode;
}

const roleInfo = {
  student: {
    name: "Student Portal",
    description: "Student Dashboard",
    initials: "JD",
    links: [
      { label: "Overview", href: "/student", icon: "⌂" },
      { label: "Announcements", href: "/student/announcements", icon: "▤" },
      { label: "Events", href: "/student/events", icon: "▦" },
      { label: "My Profile", href: "/student/profile", icon: "♙" },
    ],
  },
  admin: {
    name: "Staff Administration",
    description: "Administrative Dashboard",
    initials: "MS",
    links: [
      { label: "Overview", href: "/admin", icon: "⌂" },
      { label: "Announcements", href: "/admin/announcements", icon: "▤" },
      { label: "Events", href: "/admin/events", icon: "▦" },
      { label: "Students", href: "/admin/students", icon: "♙" },
    ],
  },
  "super-admin": {
    name: "Super Administration",
    description: "System Control Center",
    initials: "SA",
    links: [
      { label: "Overview", href: "/super-admin", icon: "⌂" },
      { label: "Users", href: "/super-admin/users", icon: "♙" },
      { label: "Announcements", href: "/super-admin/announcements", icon: "▤" },
      { label: "Events", href: "/super-admin/events", icon: "▦" },
      { label: "System Settings", href: "/super-admin/settings", icon: "⚙" },
    ],
  },
};

export default function DashboardShell({
  role,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const info = roleInfo[role];

  const [authorized, setAuthorized] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("community-portal-session");

      if (!saved) {
        window.location.replace(
          role === "student"
            ? "/login"
            : role === "admin"
              ? "/admin/login"
              : "/super-admin/login",
        );
        return;
      }

      const session = JSON.parse(saved);

      if (session.role !== role) {
        window.location.replace(
          session.role === "student"
            ? "/student"
            : session.role === "admin"
              ? "/admin"
              : "/super-admin",
        );
        return;
      }

      setUserName(session.name || "Portal User");
      setAuthorized(true);
    } catch {
      localStorage.removeItem("community-portal-session");
      window.location.replace("/login");
    }
  }, [role]);

  function logout() {
    localStorage.removeItem("community-portal-session");
    window.location.href = "/";
  }

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-secondary">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* SIDEBAR */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-surface lg:flex">
        <Link
          href="/"
          className="flex items-center gap-3 border-b border-border px-6 py-6"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white">
            S
          </div>

          <div>
            <p className="text-sm font-bold">COMMUNITY PORTAL</p>
            <p className="text-xs text-secondary">SorSU - Bulan</p>
          </div>
        </Link>

        <div className="px-5 py-6">
          <p className="text-xs font-bold uppercase tracking-widest text-muted">
            {info.description}
          </p>

          <nav className="mt-5 space-y-2">
            {info.links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-primary text-white"
                      : "text-secondary hover:bg-background hover:text-primary"
                  }`}
                >
                  <span className="text-lg">{link.icon}</span>
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-border p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-soft font-bold text-primary">
              {info.initials}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{userName}</p>
              <p className="text-xs text-secondary">{roleInfo[role].name}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full rounded-xl border border-border px-4 py-3 text-left text-sm font-semibold text-secondary hover:border-red-500 hover:text-red-500"
          >
            ↪ Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface/95 px-5 py-4 backdrop-blur sm:px-8">
          <div>
            <p className="text-xs text-secondary">
              Community Portal / {info.description}
            </p>

            <h1 className="mt-1 text-lg font-bold">{info.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <button
              onClick={logout}
              className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-secondary hover:text-primary lg:hidden"
            >
              Sign Out
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-7xl p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
