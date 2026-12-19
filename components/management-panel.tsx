"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import DashboardShell from "./dashboard-shell";

import {
  getDatabase,
  saveDatabase,
  type PortalDatabase,
  type Announcement,
  type CampusEvent,
  type Student,
  type PortalRole,
} from "../lib/demo-data";

type Section = "announcements" | "events" | "students";

interface ManagementPanelProps {
  role: PortalRole;
  section: Section;
}

const emptyForm = {
  id: "",
  title: "",
  description: "",
  category: "General",
  date: "",
  location: "",
  name: "",
  email: "",
  course: "BS Information Technology",
  year: "1st Year",
  status: "Published",
};

export default function ManagementPanel({
  role,
  section,
}: ManagementPanelProps) {
  const [database, setDatabase] = useState<PortalDatabase | null>(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [notice, setNotice] = useState("");

  const canManage = role === "admin" || role === "super-admin";
  const isStudent = role === "student";

  useEffect(() => {
    const refresh = () => setDatabase(getDatabase());

    refresh();

    window.addEventListener("portal-database-updated", refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener("portal-database-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const items = useMemo(() => {
    if (!database) return [];

    if (section === "announcements") {
      return database.announcements.filter((item) =>
        `${item.title} ${item.description} ${item.category}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      );
    }

    if (section === "events") {
      return database.events.filter((item) =>
        `${item.title} ${item.description} ${item.location}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      );
    }

    return database.students.filter((item) =>
      `${item.id} ${item.name} ${item.email} ${item.course}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [database, section, search]);

  const titles = {
    announcements: "Announcements Management",
    events: "Campus Events Management",
    students: "Student Records Management",
  };

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setNotice("");
  }

  function openEdit(item: Announcement | CampusEvent | Student) {
    setEditingId(item.id);

    if (section === "students") {
      const student = item as Student;

      setForm({
        ...emptyForm,
        id: student.id,
        name: student.name,
        email: student.email,
        course: student.course,
        year: student.year,
        status: student.status,
      });
    } else {
      const record = item as Announcement | CampusEvent;

      setForm({
        ...emptyForm,
        id: record.id,
        title: record.title,
        description: record.description,
        category: record.category,
        date: record.date,
        location: "location" in record ? record.location : "",
        status: record.status,
      });
    }

    setShowForm(true);
    setNotice("");
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!database) return;

    const updated: PortalDatabase = {
      ...database,
      announcements: [...database.announcements],
      events: [...database.events],
      students: [...database.students],
    };

    if (section === "announcements") {
      const record: Announcement = {
        id: editingId || `ANN-${Date.now()}`,
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        date: form.date,
        status: form.status as "Published" | "Draft",
      };

      updated.announcements = editingId
        ? updated.announcements.map((item) =>
            item.id === editingId ? record : item,
          )
        : [record, ...updated.announcements];
    }

    if (section === "events") {
      const record: CampusEvent = {
        id: editingId || `EVT-${Date.now()}`,
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        date: form.date,
        location: form.location.trim(),
        status: "Upcoming",
      };

      updated.events = editingId
        ? updated.events.map((item) => (item.id === editingId ? record : item))
        : [record, ...updated.events];
    }

    if (section === "students") {
      const record: Student = {
        id: editingId || form.id.trim(),
        name: form.name.trim(),
        email: form.email.trim(),
        course: form.course,
        year: form.year,
        status: form.status as "Active" | "Inactive",
      };

      updated.students = editingId
        ? updated.students.map((item) =>
            item.id === editingId ? record : item,
          )
        : [record, ...updated.students];
    }

    saveDatabase(updated);
    setDatabase(updated);
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setNotice("Your changes have been saved successfully.");
  }

  function handleDelete(id: string) {
    if (!database || !canManage) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this record?",
    );

    if (!confirmed) return;

    const updated: PortalDatabase = {
      ...database,
      announcements:
        section === "announcements"
          ? database.announcements.filter((item) => item.id !== id)
          : database.announcements,
      events:
        section === "events"
          ? database.events.filter((item) => item.id !== id)
          : database.events,
      students:
        section === "students"
          ? database.students.filter((item) => item.id !== id)
          : database.students,
    };

    saveDatabase(updated);
    setDatabase(updated);
    setNotice("Record deleted successfully.");
  }

  if (!database) {
    return (
      <DashboardShell role={role}>
        <p className="text-secondary">Loading records...</p>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell role={role}>
      <div className="space-y-6">
        {/* HEADER */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              COMMUNITY PORTAL / MANAGEMENT
            </p>

            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              {titles[section]}
            </h2>

            <p className="mt-2 text-sm text-secondary">
              {isStudent
                ? "Browse the latest campus information."
                : "Create, update, and manage campus records."}
            </p>
          </div>

          {canManage && (
            <button
              onClick={openCreate}
              className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:opacity-90"
            >
              + Add New
            </button>
          )}
        </section>

        {/* NOTIFICATION */}
        {notice && (
          <div
            role="status"
            className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-600"
          >
            {notice}
          </div>
        )}

        {/* SEARCH */}
        <section className="rounded-2xl border border-border bg-surface p-5">
          <label className="mb-2 block text-sm font-semibold">
            Search Records
          </label>

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={`Search ${section}...`}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
          />

          <p className="mt-3 text-xs text-secondary">
            {items.length} record(s) found
          </p>
        </section>

        {/* FORM */}
        {showForm && (
          <section className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="text-lg font-bold">
              {editingId ? "Edit Record" : "Create New Record"}
            </h3>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {section === "students" ? (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Student ID
                    </label>
                    <input
                      required
                      disabled={!!editingId}
                      value={form.id}
                      onChange={(e) => setForm({ ...form, id: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm disabled:opacity-50"
                      placeholder="Example: 2026-004"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Complete Name
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                      placeholder="Student name"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                      placeholder="Student email"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Course
                      </label>
                      <select
                        value={form.course}
                        onChange={(e) =>
                          setForm({ ...form, course: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                      >
                        <option>BS Information Technology</option>
                        <option>BS Information Systems</option>
                        <option>BS Computer Science</option>
                        <option>BTVTED - Computer Systems Servicing</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Year Level
                      </label>
                      <select
                        value={form.year}
                        onChange={(e) =>
                          setForm({ ...form, year: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                      >
                        <option>1st Year</option>
                        <option>2nd Year</option>
                        <option>3rd Year</option>
                        <option>4th Year</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Account Status
                    </label>
                    <select
                      value={form.status}
                      onChange={(e) =>
                        setForm({ ...form, status: e.target.value })
                      }
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Title
                    </label>
                    <input
                      required
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                      placeholder="Enter title"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Description
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                      placeholder="Write details here..."
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Category
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) =>
                          setForm({ ...form, category: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                      >
                        <option>General</option>
                        <option>Academic</option>
                        <option>Student Affairs</option>
                        <option>Campus Updates</option>
                        <option>Community</option>
                        <option>Student Activities</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Date
                      </label>
                      <input
                        required
                        type="date"
                        value={form.date}
                        onChange={(e) =>
                          setForm({ ...form, date: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                      />
                    </div>
                  </div>

                  {section === "events" && (
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Location
                      </label>
                      <input
                        required
                        value={form.location}
                        onChange={(e) =>
                          setForm({ ...form, location: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                        placeholder="Event venue"
                      />
                    </div>
                  )}

                  {section === "announcements" && (
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Publication Status
                      </label>
                      <select
                        value={form.status}
                        onChange={(e) =>
                          setForm({ ...form, status: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"
                      >
                        <option>Published</option>
                        <option>Draft</option>
                      </select>
                    </div>
                  )}
                </>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white"
                >
                  {editingId ? "Save Changes" : "Create Record"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-border px-6 py-3 text-sm font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* RECORDS */}
        <section className="space-y-4">
          {items.length === 0 && (
            <div className="rounded-2xl border border-border bg-surface p-10 text-center">
              <p className="text-3xl">📂</p>
              <h3 className="mt-4 font-bold">No records found</h3>
              <p className="mt-2 text-sm text-secondary">
                Try another search or create a new record.
              </p>
            </div>
          )}

          {section === "announcements" &&
            (items as Announcement[]).map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
                    {item.category}
                  </span>
                  <span className="text-xs text-secondary">
                    {item.status} · {item.date}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-secondary">
                  {item.description}
                </p>

                {canManage && (
                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => openEdit(item)}
                      className="text-sm font-bold text-primary"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-sm font-bold text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </article>
            ))}

          {section === "events" &&
            (items as CampusEvent[]).map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="flex flex-wrap justify-between gap-3">
                  <span className="text-xs font-bold text-primary">
                    {item.category}
                  </span>
                  <span className="text-xs text-secondary">{item.status}</span>
                </div>

                <h3 className="mt-3 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-secondary">
                  {item.description}
                </p>
                <p className="mt-3 text-sm text-secondary">📅 {item.date}</p>
                <p className="mt-2 text-sm text-secondary">
                  📍 {item.location}
                </p>

                {canManage && (
                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => openEdit(item)}
                      className="text-sm font-bold text-primary"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-sm font-bold text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </article>
            ))}

          {section === "students" &&
            (items as Student[]).map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="mt-1 text-xs text-secondary">{item.id}</p>
                  </div>
                  <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
                    {item.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-sm text-secondary">
                  <p>✉ {item.email}</p>
                  <p>🎓 {item.course}</p>
                  <p>📚 {item.year}</p>
                </div>

                {canManage && (
                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => openEdit(item)}
                      className="text-sm font-bold text-primary"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-sm font-bold text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </article>
            ))}
        </section>

        {!canManage && (
          <p className="rounded-xl border border-border bg-surface p-4 text-xs text-secondary">
            You have read-only access. Contact an administrator for record
            management.
          </p>
        )}
      </div>
    </DashboardShell>
  );
}
