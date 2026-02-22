// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { getAllBooks } from "../services/catalogService";
import { countStudents, countLibrarians } from "../services/userService";

export default function Dashboard() {
  const [bookCount, setBookCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);
  const [librarianCount, setLibrarianCount] = useState(0);

  const role = localStorage.getItem("role");

  useEffect(() => {
    loadCounts();
  }, []);

  const loadCounts = async () => {
    try {
      const booksRes = await getAllBooks();
      setBookCount(booksRes.data.length);

      const studRes = await countStudents();
      setStudentCount(studRes.data);

      const libRes = await countLibrarians();
      setLibrarianCount(libRes.data);
    } catch (err) {
      console.error("Error fetching dashboard counts:", err);
    }
  };

  return (
    <div>

      {/* ==========================================================
                        SECTION - 1 : HERO BANNER
      ========================================================== */}
      <section
        className="text-white d-flex align-items-center"
        style={{
          height: "250px",
          background:
            "linear-gradient(to right, #007bffcc, #6610f2cc), url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f') center/cover",
        }}
      >
        <div className="container text-center">
          <h1 className="fw-bold" style={{ fontSize: "45px" }}>
            Welcome to Digital Library Portal
          </h1>
          <p style={{ fontSize: "18px" }}>
            Read • Learn • Borrow • Explore — Your Knowledge Hub
          </p>
        </div>
      </section>

      {/* ==========================================================
                        SECTION - 2 : COUNTERS
      ========================================================== */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-4 mb-4">
              <div className="p-4 shadow-sm rounded counter-box">
                <h2 className="counter-value text-primary">{bookCount}</h2>
                <h5>Total Books</h5>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="p-4 shadow-sm rounded counter-box">
                <h2 className="counter-value text-success">{studentCount}</h2>
                <h5>Total Students</h5>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="p-4 shadow-sm rounded counter-box">
                <h2 className="counter-value text-warning">{librarianCount}</h2>
                <h5>Total Librarians</h5>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================================
                        SECTION - 3 : ACTION CARDS
      ========================================================== */}
      <section className="container py-4">
        <h3 className="mb-4 fw-bold">Quick Actions</h3>
        <div className="row">

          {/* ===== STUDENT ACCESS ===== */}
          {role === "STUDENT" && (
            <>
              <div className="col-md-4 mb-4">
                <div className="card shadow action-card">
                  <div className="card-body text-center">
                    <i className="bi bi-book fs-1 text-primary"></i>
                    <h5 className="mt-3">Browse Books</h5>
                    <p>See available books in the library.</p>
                    <a href="/books" className="btn btn-primary">
                      View Books
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-md-4 mb-4">
                <div className="card shadow action-card">
                  <div className="card-body text-center">
                    <i className="bi bi-person fs-1 text-success"></i>
                    <h5 className="mt-3">My Profile</h5>
                    <p>View & update your personal details.</p>
                    <a href="/profile" className="btn btn-success">
                      View Profile
                    </a>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ===== LIBRARIAN ACCESS ===== */}
          {role === "LIBRARIAN" && (
            <>
              <div className="col-md-4 mb-4">
                <div className="card shadow action-card">
                  <div className="card-body text-center">
                    <i className="bi bi-journal-plus fs-1 text-primary"></i>
                    <h5 className="mt-3">Manage Books</h5>
                    <p>Add, delete and manage all books.</p>
                    <a href="/books" className="btn btn-primary">
                      Manage Books
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-md-4 mb-4">
                <div className="card shadow action-card">
                  <div className="card-body text-center">
                    <i className="bi bi-people fs-1 text-success"></i>
                    <h5 className="mt-3">Manage Users</h5>
                    <p>View and manage students & librarians.</p>
                    <a href="/users" className="btn btn-success">
                      View Users
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-md-4 mb-4">
                <div className="card shadow action-card">
                  <div className="card-body text-center">
                    <i className="bi bi-bookmark-check fs-1 text-warning"></i>
                    <h5 className="mt-3">Loan Management</h5>
                    <p>Handle borrowing & returning of books.</p>
                    <a href="/loans" className="btn btn-warning text-white">
                      Manage Loans
                    </a>
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </section>

    </div>
  );
}
