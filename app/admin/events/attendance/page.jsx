"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getCommunityData,
  saveCommunityData,
} from "../../../../lib/community-data";

export default function EventAttendancePage() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState("");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const data = getCommunityData();

    setEvents(data.events || []);
    setRegistrations(data.registrations || []);
    setAttendance(data.attendance || []);

    if (data.events?.length) {
      setSelectedEvent(String(data.events[0].id));
    }
  }, []);

  const participants = useMemo(() => {
    return registrations.filter(
      (registration) => String(registration.eventId) === selectedEvent,
    );
  }, [registrations, selectedEvent]);

  const filteredParticipants = participants.filter((participant) => {
    const name = (participant.studentName || "").toLowerCase();
    const id = (participant.studentId || "").toLowerCase();

    return (
      name.includes(search.toLowerCase()) || id.includes(search.toLowerCase())
    );
  });

  const getStatus = (participant) => {
    const record = attendance.find(
      (item) =>
        String(item.eventId) === selectedEvent &&
        item.studentId === participant.studentId,
    );

    return record?.status || "Not Marked";
  };

  const markAttendance = (participant, status) => {
    const data = getCommunityData();

    const existing = (data.attendance || []).filter(
      (item) =>
        !(
          String(item.eventId) === selectedEvent &&
          item.studentId === participant.studentId
        ),
    );

    const updatedRecord = {
      id: `ATT-${Date.now()}`,
      eventId: selectedEvent,
      studentId: participant.studentId,
      studentName: participant.studentName,
      status,
      recordedAt: new Date().toISOString(),
    };

    const updatedAttendance = [...existing, updatedRecord];

    const success = saveCommunityData({
      ...data,
      attendance: updatedAttendance,
    });

    if (!success) {
      setMessage("Unable to save attendance.");
      return;
    }

    setAttendance(updatedAttendance);
    setMessage(`${participant.studentName}: marked ${status}.`);
  };

  const selectedEventData = events.find(
    (event) => String(event.id) === selectedEvent,
  );

  const presentCount = participants.filter(
    (participant) => getStatus(participant) === "Present",
  ).length;

  const absentCount = participants.filter(
    (participant) => getStatus(participant) === "Absent",
  ).length;

  const pendingCount = participants.length - presentCount - absentCount;

  return (
    <main className="attendance-page">
      <div className="attendance-container">
        <header className="page-header">
          <span className="eyebrow">EVENT MANAGEMENT</span>
          <h1>Attendance Tracking</h1>
          <p>Monitor registered participants and record attendance.</p>
        </header>

        {message && (
          <div className="message" role="status">
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}

        <section className="control-card">
          <label>Select Event</label>

          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
          >
            {events.map((event) => (
              <option key={event.id} value={String(event.id)}>
                {event.title}
              </option>
            ))}
          </select>

          {selectedEventData && (
            <p className="event-info">
              {selectedEventData.venue || "Venue not specified"}
            </p>
          )}
        </section>

        <section className="statistics">
          <div className="stat-card">
            <span>Total Registered</span>
            <strong>{participants.length}</strong>
          </div>

          <div className="stat-card">
            <span>Present</span>
            <strong>{presentCount}</strong>
          </div>

          <div className="stat-card">
            <span>Absent</span>
            <strong>{absentCount}</strong>
          </div>

          <div className="stat-card">
            <span>Not Marked</span>
            <strong>{pendingCount}</strong>
          </div>
        </section>

        <section className="participants-card">
          <div className="table-header">
            <div>
              <h2>Registered Participants</h2>
              <p>Manage attendance for this event.</p>
            </div>

            <input
              type="search"
              placeholder="Search name or student ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Student ID</th>
                  <th>Registration Date</th>
                  <th>Attendance</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredParticipants.map((participant) => {
                  const status = getStatus(participant);

                  return (
                    <tr key={participant.id}>
                      <td>{participant.studentName}</td>
                      <td>{participant.studentId}</td>

                      <td>
                        {participant.registeredAt
                          ? new Date(
                              participant.registeredAt,
                            ).toLocaleDateString("en-PH")
                          : "—"}
                      </td>

                      <td>
                        <span
                          className={`status ${status.toLowerCase().replace(" ", "-")}`}
                        >
                          {status}
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">
                          <button
                            className="present-button"
                            onClick={() =>
                              markAttendance(participant, "Present")
                            }
                          >
                            Present
                          </button>

                          <button
                            className="absent-button"
                            onClick={() =>
                              markAttendance(participant, "Absent")
                            }
                          >
                            Absent
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {filteredParticipants.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      No registered participants found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <style jsx>{`
        .attendance-page {
          min-height: 100vh;
          background: #f7f8fa;
          padding: 45px 24px;
          color: #202938;
        }

        .attendance-container {
          max-width: 1250px;
          margin: auto;
        }

        .eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          color: #64748b;
        }

        h1 {
          font-size: 30px;
          margin: 9px 0;
        }

        .page-header p,
        .table-header p {
          color: #64748b;
          font-size: 13px;
        }

        .control-card,
        .participants-card,
        .stat-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
        }

        .control-card {
          padding: 22px;
          margin: 28px 0;
        }

        .control-card label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .control-card select {
          width: 100%;
          max-width: 500px;
          padding: 12px;
          border: 1px solid #dce1e7;
          border-radius: 7px;
        }

        .event-info {
          margin-top: 10px;
          color: #64748b;
          font-size: 12px;
        }

        .statistics {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          margin-bottom: 25px;
        }

        .stat-card {
          padding: 20px;
        }

        .stat-card span,
        .stat-card strong {
          display: block;
        }

        .stat-card span {
          color: #64748b;
          font-size: 12px;
        }

        .stat-card strong {
          font-size: 28px;
          margin-top: 10px;
        }

        .participants-card {
          padding: 24px;
        }

        .table-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 22px;
        }

        .table-header h2 {
          font-size: 18px;
          margin-bottom: 6px;
        }

        .table-header input {
          padding: 11px;
          border: 1px solid #dce1e7;
          border-radius: 7px;
          min-width: 240px;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        table {
          width: 100%;
          min-width: 850px;
          border-collapse: collapse;
          text-align: left;
        }

        th {
          background: #f8fafc;
          color: #64748b;
          font-size: 12px;
          padding: 14px;
        }

        td {
          padding: 15px 14px;
          border-bottom: 1px solid #edf0f3;
          font-size: 13px;
        }

        .status {
          font-size: 11px;
          padding: 6px 10px;
          border-radius: 20px;
          background: #f1f5f9;
          color: #475569;
        }

        .status.present {
          background: #dcfce7;
          color: #166534;
        }

        .status.absent {
          background: #fee2e2;
          color: #991b1b;
        }

        .action-buttons {
          display: flex;
          gap: 7px;
        }

        .action-buttons button {
          padding: 7px 10px;
          border: none;
          border-radius: 5px;
          font-size: 11px;
          cursor: pointer;
        }

        .present-button {
          background: #dcfce7;
          color: #166534;
        }

        .absent-button {
          background: #fee2e2;
          color: #991b1b;
        }

        .empty-state {
          text-align: center;
          color: #64748b;
          padding: 35px;
        }

        .message {
          background: #eff6ff;
          color: #1e40af;
          padding: 13px;
          border-radius: 7px;
          margin-top: 20px;
          display: flex;
          justify-content: space-between;
        }

        .message button {
          border: none;
          background: none;
          font-size: 18px;
          cursor: pointer;
        }

        @media (max-width: 800px) {
          .statistics {
            grid-template-columns: repeat(2, 1fr);
          }

          .table-header {
            align-items: stretch;
            flex-direction: column;
          }

          .table-header input {
            min-width: 0;
          }
        }
      `}</style>
    </main>
  );
}
