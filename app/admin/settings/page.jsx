"use client";

import { useEffect, useState } from "react";
import {
  getCommunityData,
  saveCommunityData,
} from "../../../lib/community-data";

const defaultSettings = {
  schoolName: "Community Portal",
  schoolYear: "2026-2027",
  semester: "First Semester",
  maintenanceMode: false,
};

export default function SystemSettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const data = getCommunityData();

    setSettings({
      ...defaultSettings,
      ...(data.settings || {}),
    });
  }, []);

  function handleChange(field, value) {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSaved(false);
  }

  function handleSave(e) {
    e.preventDefault();

    const data = getCommunityData();

    const success = saveCommunityData({
      ...data,
      settings,
    });

    setSaved(success);
  }

  function restoreDefaults() {
    const confirmed = window.confirm("Restore the default system settings?");

    if (!confirmed) return;

    setSettings(defaultSettings);
    setSaved(false);
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Administration
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            System Settings
          </h1>

          <p className="mt-2 text-gray-500">
            Configure the basic information and operational preferences of your
            portal.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <section className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">
              General Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Manage your institution's basic information.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  School / Organization Name
                </label>

                <input
                  type="text"
                  value={settings.schoolName}
                  onChange={(e) => handleChange("schoolName", e.target.value)}
                  required
                  className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
                  placeholder="Enter school name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Academic Year
                </label>

                <input
                  type="text"
                  value={settings.schoolYear}
                  onChange={(e) => handleChange("schoolYear", e.target.value)}
                  required
                  className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
                  placeholder="Example: 2026-2027"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Current Semester
                </label>

                <select
                  value={settings.semester}
                  onChange={(e) => handleChange("semester", e.target.value)}
                  className="w-full rounded-lg border bg-white px-4 py-3 outline-none focus:border-blue-500"
                >
                  <option value="First Semester">First Semester</option>
                  <option value="Second Semester">Second Semester</option>
                  <option value="Summer">Summer</option>
                </select>
              </div>
            </div>
          </section>

          <section className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">
              System Operations
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Configure the operational status of the portal.
            </p>

            <div className="mt-6 flex flex-col justify-between gap-4 rounded-lg border p-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold text-gray-800">
                  Maintenance Mode
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Enable or disable the maintenance status setting.
                </p>
              </div>

              <label className="flex cursor-pointer items-center gap-3">
                <span className="text-sm font-medium text-gray-600">
                  {settings.maintenanceMode ? "Enabled" : "Disabled"}
                </span>

                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) =>
                    handleChange("maintenanceMode", e.target.checked)
                  }
                  className="h-5 w-5 accent-blue-600"
                />
              </label>
            </div>

            {settings.maintenanceMode && (
              <div className="mt-4 rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800">
                Maintenance mode is enabled in the settings. This demo setting
                does not yet restrict access to the portal.
              </div>
            )}
          </section>

          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <button
              type="button"
              onClick={restoreDefaults}
              className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100"
            >
              Restore Defaults
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Save Settings
            </button>
          </div>

          {saved && (
            <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
              Settings saved successfully!
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
