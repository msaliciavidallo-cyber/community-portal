"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getCommunityData } from "../../../../lib/community-data";

function AnnouncementDetailsContent() {
  const params = useParams();
  const router = useRouter();

  const [announcement, setAnnouncement] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getCommunityData();

    const selectedAnnouncement = (data.announcements || []).find(
      (item) => String(item.id) === String(params.id),
    );

    setAnnouncement(selectedAnnouncement || null);
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return <main className="page">Loading announcement...</main>;
  }

  if (!announcement) {
    return (
      <main className="page">
        <div className="not-found">
          <h1>Announcement not found</h1>
          <p>This announcement may have been removed or does not exist.</p>
          <button onClick={() => router.back()}>Go Back</button>
        </div>
      </main>
    );
  }

  const priority = announcement.priority || "Normal";

  return (
    <main className="page">
      <article className="announcement-container">
        <button className="back-button" onClick={() => router.back()}>
          ← Back to Announcements
        </button>

        <div className="announcement-card">
          <div className="announcement-header">
            <div className="metadata">
              <span className="category">
                {announcement.category || "General"}
              </span>

              <span className={`priority ${priority.toLowerCase()}`}>
                {priority}
              </span>
            </div>

            <h1>{announcement.title}</h1>

            <div className="author-info">
              <span>
                Posted by{" "}
                <strong>{announcement.author || "Administration"}</strong>
              </span>

              <span>
                {announcement.createdAt
                  ? new Date(announcement.createdAt).toLocaleDateString(
                      "en-PH",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )
                  : "Date unavailable"}
              </span>
            </div>
          </div>

          {announcement.image && (
            <div className="announcement-image">
              <img src={announcement.image} alt={announcement.title} />
            </div>
          )}

          <div className="announcement-content">
            <p>
              {announcement.content ||
                announcement.description ||
                "No announcement content available."}
            </p>
          </div>

          <footer className="announcement-footer">
            <span>Community Portal</span>
            <span>Official Announcement</span>
          </footer>
        </div>
      </article>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: #f7f8fa;
          padding: 45px 20px;
          color: #202938;
        }

        .announcement-container {
          max-width: 850px;
          margin: auto;
        }

        .back-button {
          border: none;
          background: transparent;
          color: #475569;
          font-size: 14px;
          cursor: pointer;
          margin-bottom: 22px;
        }

        .announcement-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          overflow: hidden;
        }

        .announcement-header {
          padding: 35px 38px 25px;
        }

        .metadata {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .category,
        .priority {
          font-size: 11px;
          font-weight: 700;
          padding: 7px 11px;
          border-radius: 20px;
        }

        .category {
          background: #eff6ff;
          color: #1d4ed8;
        }

        .priority {
          background: #f1f5f9;
          color: #475569;
        }

        .priority.important {
          background: #fef3c7;
          color: #92400e;
        }

        .priority.urgent {
          background: #fee2e2;
          color: #991b1b;
        }

        h1 {
          font-size: 30px;
          line-height: 1.35;
          margin-bottom: 18px;
        }

        .author-info {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          color: #64748b;
          font-size: 12px;
        }

        .announcement-image {
          width: 100%;
          max-height: 420px;
          overflow: hidden;
        }

        .announcement-image img {
          width: 100%;
          height: 100%;
          max-height: 420px;
          object-fit: cover;
        }

        .announcement-content {
          padding: 35px 38px;
          min-height: 180px;
        }

        .announcement-content p {
          color: #475569;
          font-size: 15px;
          line-height: 1.9;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .announcement-footer {
          border-top: 1px solid #edf0f3;
          padding: 18px 38px;
          display: flex;
          justify-content: space-between;
          color: #94a3b8;
          font-size: 11px;
        }

        .not-found {
          background: white;
          padding: 40px;
          border-radius: 12px;
          text-align: center;
        }

        .not-found p {
          color: #64748b;
          margin: 12px 0 20px;
        }

        .not-found button {
          padding: 10px 18px;
          background: #202938;
          color: white;
          border: none;
          border-radius: 7px;
          cursor: pointer;
        }

        @media (max-width: 600px) {
          .announcement-header,
          .announcement-content {
            padding: 25px 20px;
          }

          h1 {
            font-size: 24px;
          }

          .announcement-footer {
            padding: 16px 20px;
          }
        }
      `}</style>
    </main>
  );
}

export default function AnnouncementDetailsPage() {
  return (
    <Suspense fallback={<main className="page">Loading announcement...</main>}>
      <AnnouncementDetailsContent />
    </Suspense>
  );
}
