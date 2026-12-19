"use client";

import { useEffect, useState } from "react";
import {
  getCommunityData,
  saveCommunityData,
} from "../../../lib/community-data";

export default function StudentEventsPage() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [student, setStudent] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const data = getCommunityData();

    setEvents(data.events || []);
    setRegistrations(data.registrations || []);
    setStudent(data.students?.[0] || null);
  }, []);

  const isRegistered = (eventId) =>
    registrations.some(
      (registration) =>
        String(registration.eventId) === String(eventId) &&
        registration.studentId === student?.id,
    );

  const handleRegister = (event) => {
    if (!student) {
      setMessage("No student account found.");
      return;
    }

    if (isRegistered(event.id)) {
      setMessage("You are already registered for this event.");
      return;
    }

    const eventRegistrations = registrations.filter(
      (registration) => String(registration.eventId) === String(event.id),
    );

    if (event.capacity && eventRegistrations.length >= Number(event.capacity)) {
      setMessage("Sorry, this event is already full.");
      return;
    }

    const newRegistration = {
      id: `REG-${Date.now()}`,
      eventId: event.id,
      studentId: student.id,
      studentName: `${student.firstName} ${student.lastName}`,
      registeredAt: new Date().toISOString(),
      status: "Registered",
    };

    const data = getCommunityData();

    const updatedRegistrations = [
      ...(data.registrations || []),
      newRegistration,
    ];

    const success = saveCommunityData({
      ...data,
      registrations: updatedRegistrations,
    });

    if (!success) {
      setMessage("Unable to save registration.");
      return;
    }

    setRegistrations(updatedRegistrations);
    setMessage(`Successfully registered for ${event.title}!`);
  };

  const handleCancel = (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this registration?",
    );

    if (!confirmed) return;

    const data = getCommunityData();

    const updatedRegistrations = (data.registrations || []).filter(
      (registration) =>
        !(
          String(registration.eventId) === String(eventId) &&
          registration.studentId === student?.id
        ),
    );

    const success = saveCommunityData({
      ...data,
      registrations: updatedRegistrations,
    });

    if (!success) {
      setMessage("Unable to cancel registration.");
      return;
    }

    setRegistrations(updatedRegistrations);
    setMessage("Registration cancelled successfully.");
  };

  const formatDate = (date) => {
    if (!date) return "Date to be announced";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "Date unavailable";

    return parsed.toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <main className="events-page">
      <div className="events-container">
        <header className="page-header">
          <span className="eyebrow">STUDENT PORTAL</span>
          <h1>Community Events</h1>
          <p>
            Discover upcoming activities and register for events happening in
            your community.
          </p>
        </header>

        {message && (
          <div className="message" role="status">
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}

        {!student && (
          <div className="empty-state">
            No student account is currently available.
          </div>
        )}

        {events.length === 0 && (
          <div className="empty-state">
            <h2>No events available yet</h2>
            <p>Check back later for upcoming community activities.</p>
          </div>
        )}

        <div className="events-grid">
          {events.map((event) => {
            const registered = isRegistered(event.id);

            const registrationCount = registrations.filter(
              (registration) =>
                String(registration.eventId) === String(event.id),
            ).length;

            const full =
              event.capacity && registrationCount >= Number(event.capacity);

            return (
              <article className="event-card" key={event.id}>
                {event.image ? (
                  <div className="event-image">
                    <img src={event.image} alt={event.title} />
                  </div>
                ) : (
                  <div className="event-placeholder">COMMUNITY EVENT</div>
                )}

                <div className="event-content">
                  <span className="event-category">
                    {event.category || "General"}
                  </span>

                  <h2>{event.title}</h2>

                  <p className="description">
                    {event.description || "No event description available."}
                  </p>

                  <div className="event-details">
                    <p>
                      <strong>Date:</strong> {formatDate(event.date)}
                    </p>

                    <p>
                      <strong>Venue:</strong> {event.venue || "To be announced"}
                    </p>

                    <p>
                      <strong>Participants:</strong> {registrationCount}
                      {event.capacity ? ` / ${event.capacity}` : ""}
                    </p>
                  </div>

                  {registered ? (
                    <button
                      className="registered-button"
                      onClick={() => handleCancel(event.id)}
                    >
                      Registered · Cancel
                    </button>
                  ) : (
                    <button
                      className="register-button"
                      disabled={!student || full}
                      onClick={() => handleRegister(event)}
                    >
                      {!student
                        ? "Unavailable"
                        : full
                          ? "Event Full"
                          : "Register Now"}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .events-page {
          min-height: 100vh;
          background: #f7f8fa;
          padding: 48px 24px;
          color: #202938;
        }

        .events-container {
          max-width: 1150px;
          margin: auto;
        }

        .page-header {
          margin-bottom: 35px;
        }

        .eyebrow {
          color: #64748b;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        h1 {
          font-size: 32px;
          margin: 10px 0;
        }

        .page-header p {
          color: #64748b;
          max-width: 600px;
          line-height: 1.7;
        }

        .events-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .event-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          overflow: hidden;
        }

        .event-image,
        .event-placeholder {
          height: 180px;
          width: 100%;
        }

        .event-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .event-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          background: #e9edf3;
          color: #64748b;
          font-size: 12px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .event-content {
          padding: 23px;
        }

        .event-category {
          background: #eff6ff;
          color: #1d4ed8;
          padding: 6px 10px;
          font-size: 11px;
          border-radius: 20px;
        }

        .event-content h2 {
          font-size: 20px;
          margin: 18px 0 10px;
        }

        .description {
          color: #64748b;
          font-size: 13px;
          line-height: 1.7;
          min-height: 44px;
        }

        .event-details {
          border-top: 1px solid #edf0f3;
          margin-top: 18px;
          padding-top: 15px;
        }

        .event-details p {
          font-size: 12px;
          color: #475569;
          margin-bottom: 10px;
        }

        .register-button,
        .registered-button {
          width: 100%;
          padding: 12px;
          margin-top: 15px;
          border-radius: 7px;
          font-weight: 600;
          cursor: pointer;
          border: none;
        }

        .register-button {
          background: #202938;
          color: white;
        }

        .register-button:disabled {
          background: #cbd5e1;
          cursor: not-allowed;
        }

        .registered-button {
          background: #dcfce7;
          color: #166534;
        }

        .message {
          background: #eff6ff;
          color: #1e40af;
          padding: 14px;
          border-radius: 8px;
          margin-bottom: 22px;
          display: flex;
          justify-content: space-between;
        }

        .message button {
          background: none;
          border: none;
          font-size: 18px;
          cursor: pointer;
        }

        .empty-state {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 45px 20px;
          text-align: center;
          margin-bottom: 22px;
          color: #64748b;
        }

        @media (max-width: 700px) {
          .events-grid {
            grid-template-columns: 1fr;
          }

          .events-page {
            padding: 30px 15px;
          }
        }
      `}</style>
    </main>
  );
}
