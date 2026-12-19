"use client";

import { useEffect, useState } from "react";
import { getCommunityData, updateStudent } from "../../../lib/community-data";

export default function StudentProfilePage() {
  const [student, setStudent] = useState(null);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const data = getCommunityData();

    const currentStudent = data.students[0];

    if (currentStudent) {
      setStudent(currentStudent);
      setFormData(currentStudent);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Image must be smaller than 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        profilePicture: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const success = updateStudent(student.id, {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      contactNumber: formData.contactNumber,
      address: formData.address,
      profilePicture: formData.profilePicture,
    });

    if (success) {
      setStudent({ ...formData });
      setMessage("Profile updated successfully!");
    } else {
      setMessage("Unable to save profile. Please try again.");
    }

    setSaving(false);
  };

  if (!student) {
    return (
      <main className="profile-loading">
        <p>Loading student profile...</p>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <div className="profile-container">
        <header className="profile-header">
          <div>
            <p className="eyebrow">STUDENT PORTAL</p>
            <h1>My Profile</h1>
            <p>Manage your personal information.</p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="profile-card">
          <section className="profile-picture-section">
            <div className="profile-avatar">
              {formData.profilePicture ? (
                <img src={formData.profilePicture} alt="Student profile" />
              ) : (
                <span>
                  {formData.firstName?.charAt(0)}
                  {formData.lastName?.charAt(0)}
                </span>
              )}
            </div>

            <div>
              <h3>Profile Picture</h3>
              <p>Upload a profile image (maximum 2MB).</p>

              <label className="upload-button">
                Choose Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  hidden
                />
              </label>
            </div>
          </section>

          <div className="profile-divider" />

          <section className="form-section">
            <h2>Personal Information</h2>

            <div className="form-grid">
              <div className="form-group">
                <label>First Name</label>
                <input
                  name="firstName"
                  value={formData.firstName || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Last Name</label>
                <input
                  name="lastName"
                  value={formData.lastName || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact Number</label>
                <input
                  name="contactNumber"
                  value={formData.contactNumber || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full-width">
                <label>Address</label>
                <textarea
                  name="address"
                  rows="3"
                  value={formData.address || ""}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          <div className="profile-divider" />

          <section className="form-section">
            <h2>Academic Information</h2>

            <div className="form-grid">
              <div className="form-group">
                <label>Student ID</label>
                <input value={student.studentId || ""} disabled />
              </div>

              <div className="form-group">
                <label>Course</label>
                <input value={student.course || ""} disabled />
              </div>

              <div className="form-group">
                <label>Year Level</label>
                <input value={student.yearLevel || ""} disabled />
              </div>

              <div className="form-group">
                <label>Block</label>
                <input value={student.block || ""} disabled />
              </div>
            </div>

            <p className="academic-note">
              Academic information is managed by the school administration.
            </p>
          </section>

          {message && (
            <div className="profile-message" role="status">
              {message}
            </div>
          )}

          <div className="profile-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={() => {
                setFormData(student);
                setMessage("");
              }}
            >
              Cancel
            </button>

            <button type="submit" className="save-button" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .profile-page {
          min-height: 100vh;
          background: #f7f8fa;
          padding: 48px 24px;
          color: #202938;
        }

        .profile-container {
          max-width: 1000px;
          margin: auto;
        }

        .profile-header {
          margin-bottom: 28px;
        }

        .eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          color: #64748b;
        }

        .profile-header h1 {
          font-size: 30px;
          font-weight: 700;
          margin: 8px 0;
        }

        .profile-header p:last-child {
          color: #64748b;
        }

        .profile-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          padding: 32px;
        }

        .profile-picture-section {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .profile-avatar {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: #e8edf5;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          font-size: 28px;
          font-weight: 700;
          color: #34445c;
        }

        .profile-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .profile-picture-section h3 {
          font-size: 16px;
          margin-bottom: 5px;
        }

        .profile-picture-section p {
          color: #64748b;
          font-size: 13px;
          margin-bottom: 12px;
        }

        .upload-button {
          display: inline-block;
          padding: 9px 15px;
          border: 1px solid #d1d5db;
          border-radius: 7px;
          cursor: pointer;
          font-size: 13px;
        }

        .profile-divider {
          height: 1px;
          background: #edf0f3;
          margin: 30px 0;
        }

        .form-section h2 {
          font-size: 17px;
          margin-bottom: 22px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-size: 13px;
          font-weight: 600;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #dce1e7;
          border-radius: 7px;
          font: inherit;
          font-size: 14px;
          outline: none;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          border-color: #64748b;
        }

        .form-group input:disabled {
          background: #f3f4f6;
          color: #64748b;
          cursor: not-allowed;
        }

        .full-width {
          grid-column: span 2;
        }

        .academic-note {
          color: #64748b;
          font-size: 12px;
          margin-top: 16px;
        }

        .profile-message {
          padding: 13px;
          margin-top: 24px;
          border-radius: 7px;
          background: #f0fdf4;
          color: #166534;
          font-size: 14px;
        }

        .profile-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 30px;
        }

        .profile-actions button {
          padding: 11px 20px;
          border-radius: 7px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .cancel-button {
          background: white;
          border: 1px solid #d1d5db;
          color: #374151;
        }

        .save-button {
          background: #202938;
          color: white;
          border: none;
        }

        .save-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @media (max-width: 600px) {
          .profile-page {
            padding: 28px 14px;
          }

          .profile-card {
            padding: 20px;
          }

          .form-grid {
            grid-template-columns: 1fr;
          }

          .full-width {
            grid-column: span 1;
          }
        }
      `}</style>
    </main>
  );
}
