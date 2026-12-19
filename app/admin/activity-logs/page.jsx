"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getCommunityData,
  saveCommunityData,
} from "../../../lib/community-data";

export default function ActivityLogsPage() {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getCommunityData();
    setLogs(data.activityLogs || []);
    setLoading(false);
  }, []);

  const filteredLogs = useMemo(() => {
    return logs
      .filter((log) => {
        const text = [log.adminName, log.action, log.module, log.description]
          .join(" ")
          .toLowerCase();

        const matchesSearch = text.includes(search.toLowerCase());
        const matchesFilter = filter === "All" || log.action === filter;

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [logs, search, filter]);

  function clearLogs() {
    const confirmed = window.confirm(
      "Are you sure you want to clear all activity logs?",
    );

    if (!confirmed) return;

    const data = getCommunityData();
    saveCommunityData({
      ...data,
      activityLogs: [],
    });

    setLogs([]);
  }

  function formatDate(date) {
    if (!date) return "Date unavailable";

    const parsed = new Date(date);

    return Number.isNaN(parsed.getTime())
      ? "Date unavailable"
      : parsed.toLocaleString();
  }

  const actionTypes = [
    "All",
    ...new Set(logs.map((log) => log.action).filter(Boolean)),
  ];

  if (loading) {
    return <main className="p-8">Loading activity logs...</main>;
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Administration
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Activity Logs
          </h1>

          <p className="mt-2 text-gray-500">
            Review and monitor recorded administrative activities.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Activities</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {logs.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Filtered Results</p>
            <p className="mt-2 text-3xl font-bold text-blue-600">
              {filteredLogs.length}
            </p>
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search administrator, action, or module..."
            className="flex-1 rounded-lg border bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border bg-white px-4 py-3 text-sm"
          >
            {actionTypes.map((action) => (
              <option key={action} value={action}>
                {action === "All" ? "All Actions" : action}
              </option>
            ))}
          </select>

          <button
            onClick={clearLogs}
            disabled={logs.length === 0}
            className="rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Clear Logs
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="border-b bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4 font-semibold">Administrator</th>
                <th className="px-5 py-4 font-semibold">Action</th>
                <th className="px-5 py-4 font-semibold">Module</th>
                <th className="px-5 py-4 font-semibold">Description</th>
                <th className="px-5 py-4 font-semibold">Date & Time</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-16 text-center text-gray-500"
                  >
                    No activity records found.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-900">
                      {log.adminName || "Administrator"}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {log.action || "Activity"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {log.module || "General"}
                    </td>

                    <td className="max-w-xs px-5 py-4 text-gray-600">
                      {log.description || "No description provided."}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                      {formatDate(log.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-gray-400">
          Demo mode: activity records are stored in this browser's local
          storage.
        </p>
      </div>
    </main>
  );
}
