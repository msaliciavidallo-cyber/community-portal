"use client";

import { useEffect, useState } from "react";
import { getCommunityData } from "../../../lib/community-data";

export default function DashboardAnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(getCommunityData());
  }, []);

  if (!data) {
    return (
      <main className="min-h-screen bg-gray-50 p-8">Loading analytics...</main>
    );
  }

  const students = data.students || [];
  const announcements = data.announcements || [];
  const events = data.events || [];
  const registrations = data.registrations || [];
  const attendance = data.attendance || [];
  const activityLogs = data.activityLogs || [];

  const activeStudents = students.filter(
    (student) => student.status === "Active",
  ).length;

  const inactiveStudents = students.length - activeStudents;

  const presentCount = attendance.filter(
    (record) => record.status === "Present",
  ).length;

  const absentCount = attendance.filter(
    (record) => record.status === "Absent",
  ).length;

  const courseCounts = students.reduce((result, student) => {
    const course = student.course || "Unspecified";
    result[course] = (result[course] || 0) + 1;
    return result;
  }, {});

  const recentActivities = [...activityLogs]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5);

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: "🎓",
      color: "blue",
    },
    {
      title: "Active Students",
      value: activeStudents,
      icon: "✅",
      color: "green",
    },
    {
      title: "Announcements",
      value: announcements.length,
      icon: "📢",
      color: "purple",
    },
    {
      title: "Events",
      value: events.length,
      icon: "📅",
      color: "orange",
    },
    {
      title: "Registrations",
      value: registrations.length,
      icon: "📝",
      color: "cyan",
    },
    {
      title: "Attendance Records",
      value: attendance.length,
      icon: "📋",
      color: "pink",
    },
  ];

  const colorClasses = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-green-50 text-green-700",
    purple: "bg-purple-50 text-purple-700",
    orange: "bg-orange-50 text-orange-700",
    cyan: "bg-cyan-50 text-cyan-700",
    pink: "bg-pink-50 text-pink-700",
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Administration
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Dashboard Analytics
          </h1>

          <p className="mt-2 text-gray-500">
            Monitor student records, events, announcements, and portal activity.
          </p>
        </div>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-xl border bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <h2 className="mt-2 text-3xl font-bold text-gray-900">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`rounded-xl p-3 text-2xl ${colorClasses[stat.color]}`}
                >
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Student Status</h2>

            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-gray-600">
                    Active Students
                  </span>
                  <span className="font-bold text-green-600">
                    {activeStudents}
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-green-500"
                    style={{
                      width: `${
                        students.length
                          ? (activeStudents / students.length) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-gray-600">
                    Inactive Students
                  </span>
                  <span className="font-bold text-red-600">
                    {inactiveStudents}
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-red-500"
                    style={{
                      width: `${
                        students.length
                          ? (inactiveStudents / students.length) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">
              Attendance Overview
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-green-50 p-5">
                <p className="text-sm text-green-700">Present</p>
                <p className="mt-2 text-3xl font-bold text-green-700">
                  {presentCount}
                </p>
              </div>

              <div className="rounded-lg bg-red-50 p-5">
                <p className="text-sm text-red-700">Absent</p>
                <p className="mt-2 text-3xl font-bold text-red-700">
                  {absentCount}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Pending:{" "}
              {Math.max(0, registrations.length - presentCount - absentCount)}
            </p>
          </div>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">
              Students by Course
            </h2>

            {Object.keys(courseCounts).length === 0 ? (
              <p className="mt-6 text-sm text-gray-500">
                No student records available.
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                {Object.entries(courseCounts).map(([course, count]) => (
                  <div key={course}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-gray-700">
                        {course}
                      </span>
                      <span className="text-gray-500">{count} students</span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full bg-blue-500"
                        style={{
                          width: `${
                            students.length
                              ? (count / students.length) * 100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">
              Recent Activities
            </h2>

            {recentActivities.length === 0 ? (
              <p className="mt-6 text-sm text-gray-500">
                No activity records available yet.
              </p>
            ) : (
              <div className="mt-5 divide-y">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="py-4">
                    <p className="font-semibold text-gray-800">
                      {activity.action || "Activity"}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {activity.description ||
                        activity.module ||
                        "General activity"}
                    </p>

                    <p className="mt-2 text-xs text-gray-400">
                      {activity.adminName || "Administrator"} ·{" "}
                      {activity.createdAt
                        ? new Date(activity.createdAt).toLocaleString()
                        : "Date unavailable"}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <p className="mt-6 text-xs text-gray-400">
          Analytics are calculated from the demo records currently stored in
          your browser.
        </p>
      </div>
    </main>
  );
}
