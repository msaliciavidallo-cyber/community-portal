"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getCommunityData,
  saveCommunityData,
} from "../../../lib/community-data";

export default function NotificationsPage() {
  const router = useRouter();

  const [notifications, setNotifications] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getCommunityData();
    const student = data.students?.[0];

    const studentNotifications = (data.notifications || []).filter(
      (notification) =>
        !notification.studentId ||
        notification.studentId === student?.id ||
        notification.audience === "all",
    );

    setNotifications(studentNotifications);
    setLoading(false);
  }, []);

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (activeFilter === "Unread") return !notification.isRead;
    if (activeFilter === "Read") return notification.isRead;
    return true;
  });

  function updateStorage(updatedNotifications) {
    const data = getCommunityData();

    const otherNotifications = (data.notifications || []).filter(
      (notification) =>
        !notifications.some((current) => current.id === notification.id),
    );

    saveCommunityData({
      ...data,
      notifications: [...otherNotifications, ...updatedNotifications],
    });

    setNotifications(updatedNotifications);
  }

  function markAsRead(id) {
    const updated = notifications.map((notification) =>
      notification.id === id ? { ...notification, isRead: true } : notification,
    );

    updateStorage(updated);
  }

  function markAllAsRead() {
    const updated = notifications.map((notification) => ({
      ...notification,
      isRead: true,
    }));

    updateStorage(updated);
  }

  function deleteNotification(id) {
    const updated = notifications.filter(
      (notification) => notification.id !== id,
    );

    updateStorage(updated);
  }

  function formatDate(date) {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString();
  }

  function getNotificationIcon(type) {
    switch (type?.toLowerCase()) {
      case "event":
        return "📅";
      case "announcement":
        return "📢";
      case "registration":
        return "📝";
      case "system":
        return "⚙️";
      default:
        return "🔔";
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 p-8">
        Loading notifications...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => router.back()}
          className="mb-6 text-sm font-medium text-blue-700 hover:underline"
        >
          ← Back
        </button>

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Student Portal
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              Notifications
            </h1>

            <p className="mt-2 text-gray-500">
              Stay updated with announcements, events, and important reminders.
            </p>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
            >
              Mark all as read
            </button>
          )}
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Notifications</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {notifications.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Unread</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {unreadCount}
            </h2>
          </div>

          <div className="col-span-2 rounded-xl border bg-white p-5 shadow-sm sm:col-span-1">
            <p className="text-sm text-gray-500">Read</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {notifications.length - unreadCount}
            </h2>
          </div>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {["All", "Unread", "Read"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? "bg-blue-600 text-white"
                  : "border bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          {filteredNotifications.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mb-4 text-5xl">🔔</div>

              <h2 className="text-lg font-bold text-gray-800">
                No notifications found
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {activeFilter === "All"
                  ? "You don't have any notifications yet."
                  : `You don't have any ${activeFilter.toLowerCase()} notifications.`}
              </p>
            </div>
          ) : (
            <div className="divide-y">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex flex-col gap-4 p-5 transition hover:bg-gray-50 sm:flex-row sm:items-start ${
                    !notification.isRead ? "bg-blue-50/50" : "bg-white"
                  }`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-100 text-2xl">
                    {getNotificationIcon(notification.type)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-gray-900">
                        {notification.title || "Notification"}
                      </h3>

                      {!notification.isRead && (
                        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-700">
                          New
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {notification.message ||
                        notification.content ||
                        "You have a new notification."}
                    </p>

                    <p className="mt-3 text-xs text-gray-400">
                      {formatDate(notification.createdAt || notification.date)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">
                      {!notification.isRead && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="text-sm font-semibold text-blue-700 hover:underline"
                        >
                          Mark as read
                        </button>
                      )}

                      {notification.link && (
                        <button
                          onClick={() => router.push(notification.link)}
                          className="text-sm font-semibold text-blue-700 hover:underline"
                        >
                          View details
                        </button>
                      )}

                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="text-sm font-semibold text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
