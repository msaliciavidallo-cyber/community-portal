"use client";

import { useEffect, useMemo, useState } from "react";
import { getCommunityData } from "../../../../lib/community-data";

export default function StudentDirectoryPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    const loadStudents = () => {
      const data = getCommunityData();
      setStudents(data.students || []);
    };

    loadStudents();

    window.addEventListener("storage", loadStudents);

    return () => {
      window.removeEventListener("storage", loadStudents);
    };
  }, []);

  const courses = [
    "All",
    ...new Set(students.map((student) => student.course).filter(Boolean)),
  ];

  const years = [
    "All",
    ...new Set(students.map((student) => student.yearLevel).filter(Boolean)),
  ];

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const fullName =
        `${student.firstName || ""} ${student.lastName || ""}`.toLowerCase();

      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        (student.studentId || "").toLowerCase().includes(search.toLowerCase());

      const matchesCourse =
        courseFilter === "All" || student.course === courseFilter;

      const matchesYear =
        yearFilter === "All" || student.yearLevel === yearFilter;

      return matchesSearch && matchesCourse && matchesYear;
    });
  }, [students, search, courseFilter, yearFilter]);

  return (
    <main className="directory-page">
      <div className="directory-container">
        <header className="page-header">
          <div>
            <span className="eyebrow">STUDENT MANAGEMENT</span>
            <h1>Student Directory</h1>
            <p>Browse and manage the student community.</p>
          </div>

          <div className="student-count">
            <strong>{students.length}</strong>
            <span>Total Students</span>
          </div>
        </header>

        <section className="directory-card">
          <div className="toolbar">
            <input
              type="search"
              placeholder="Search student name or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
            >
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course === "All" ? "All Courses" : course}
                </option>
              ))}
            </select>

            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year === "All" ? "All Year Levels" : year}
                </option>
              ))}
            </select>
          </div>

          <div className="results-label">
            Showing {filteredStudents.length} of {students.length} students
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Course</th>
                  <th>Year & Section</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-cell">
                        <div className="avatar">
                          {student.profilePicture ? (
                            <img src={student.profilePicture} alt="" />
                          ) : (
                            `${student.firstName?.[0] || ""}${student.lastName?.[0] || ""}`
                          )}
                        </div>

                        <div>
                          <strong>
                            {student.firstName} {student.lastName}
                          </strong>
                          <small>{student.email}</small>
                        </div>
                      </div>
                    </td>

                    <td>{student.studentId}</td>
                    <td>{student.course}</td>
                    <td>
                      {student.yearLevel} - {student.section}
                    </td>

                    <td>
                      <span
                        className={`status ${student.status?.toLowerCase()}`}
                      >
                        {student.status || "Active"}
                      </span>
                    </td>

                    <td>
                      <button
                        className="view-button"
                        onClick={() => setSelectedStudent(student)}
                      >
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-state">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {selectedStudent && (
        <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
          <div className="student-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-button"
              onClick={() => setSelectedStudent(null)}
            >
              ×
            </button>

            <div className="modal-avatar">
              {selectedStudent.profilePicture ? (
                <img src={selectedStudent.profilePicture} alt="" />
              ) : (
                `${selectedStudent.firstName?.[0] || ""}${selectedStudent.lastName?.[0] || ""}`
              )}
            </div>

            <h2>
              {selectedStudent.firstName} {selectedStudent.lastName}
            </h2>

            <p className="modal-subtitle">{selectedStudent.studentId}</p>

            <div className="student-details">
              <p>
                <strong>Email:</strong> {selectedStudent.email || "—"}
              </p>
              <p>
                <strong>Contact:</strong> {selectedStudent.contactNumber || "—"}
              </p>
              <p>
                <strong>Address:</strong> {selectedStudent.address || "—"}
              </p>
              <p>
                <strong>Course:</strong> {selectedStudent.course || "—"}
              </p>
              <p>
                <strong>Year:</strong> {selectedStudent.yearLevel || "—"}
              </p>
              <p>
                <strong>Section:</strong> {selectedStudent.section || "—"}
              </p>
              <p>
                <strong>Status:</strong> {selectedStudent.status || "Active"}
              </p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .directory-page {
          min-height: 100vh;
          background: #f7f8fa;
          padding: 48px 24px;
          color: #202938;
        }

        .directory-container {
          max-width: 1250px;
          margin: auto;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 28px;
        }

        .eyebrow {
          font-size: 11px;
          letter-spacing: 1.5px;
          font-weight: 700;
          color: #64748b;
        }

        h1 {
          font-size: 30px;
          margin: 8px 0;
        }

        .page-header p {
          color: #64748b;
        }

        .student-count {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 15px 22px;
          display: flex;
          flex-direction: column;
        }

        .student-count strong {
          font-size: 25px;
        }

        .student-count span {
          font-size: 12px;
          color: #64748b;
        }

        .directory-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 24px;
        }

        .toolbar {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 12px;
        }

        .toolbar input,
        .toolbar select {
          padding: 12px;
          border: 1px solid #dce1e7;
          border-radius: 7px;
          font-size: 13px;
          min-width: 0;
          background: white;
        }

        .results-label {
          margin: 24px 0 15px;
          color: #64748b;
          font-size: 13px;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          min-width: 850px;
          text-align: left;
        }

        th {
          background: #f8fafc;
          color: #64748b;
          font-size: 12px;
          font-weight: 600;
          padding: 14px;
        }

        td {
          padding: 16px 14px;
          border-bottom: 1px solid #edf0f3;
          font-size: 13px;
        }

        .student-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .student-cell strong,
        .student-cell small {
          display: block;
        }

        .student-cell small {
          margin-top: 4px;
          color: #64748b;
        }

        .avatar,
        .modal-avatar {
          width: 42px;
          height: 42px;
          background: #e8edf5;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          font-weight: 700;
          color: #34445c;
        }

        .avatar img,
        .modal-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .status {
          background: #dcfce7;
          color: #166534;
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 11px;
        }

        .view-button {
          background: white;
          border: 1px solid #d1d5db;
          padding: 8px 12px;
          border-radius: 6px;
          cursor: pointer;
        }

        .empty-state {
          text-align: center;
          color: #64748b;
          padding: 40px;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.45);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          z-index: 100;
        }

        .student-modal {
          background: white;
          border-radius: 14px;
          padding: 32px;
          width: 100%;
          max-width: 460px;
          position: relative;
        }

        .close-button {
          position: absolute;
          top: 12px;
          right: 18px;
          border: none;
          background: none;
          font-size: 27px;
          cursor: pointer;
        }

        .modal-avatar {
          width: 75px;
          height: 75px;
          margin: 0 auto 15px;
          font-size: 23px;
        }

        .student-modal h2,
        .modal-subtitle {
          text-align: center;
        }

        .student-modal h2 {
          font-size: 21px;
        }

        .modal-subtitle {
          color: #64748b;
          font-size: 13px;
          margin-top: 5px;
        }

        .student-details {
          margin-top: 25px;
          border-top: 1px solid #edf0f3;
          padding-top: 18px;
        }

        .student-details p {
          font-size: 13px;
          margin-bottom: 13px;
          overflow-wrap: anywhere;
        }

        @media (max-width: 700px) {
          .page-header {
            align-items: flex-start;
            gap: 15px;
            flex-direction: column;
          }

          .toolbar {
            grid-template-columns: 1fr;
          }

          .directory-card {
            padding: 15px;
          }
        }
      `}</style>
    </main>
  );
}
