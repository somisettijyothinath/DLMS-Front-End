import React, { useEffect, useState } from "react";
import { getAllBooks } from "../services/catalogService";
import { useNavigate } from "react-router-dom";

// BooksPage component to display list of books with options to view copies, add copy, and edit book details
export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = () => {
    getAllBooks()
      .then((res) => setBooks(res.data))
      .catch((err) => console.error("Failed to load books", err));
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Books List</h3>
      {role === "LIBRARIAN" && (
        <>
          <button className="btn btn-success mb-3" onClick={() => navigate("/add-book")}>Add Book</button>
        </>
      )}

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
            <th>Subject</th>
            <th>Total Copies</th>
            <th>Available Copies</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.isbn}</td>
              <td>{b.subject}</td>
              <td>{b.totalCopies}</td>
              <td>
                <span
                  className={
                    b.availableCopies > 0
                      ? "badge bg-success"
                      : "badge bg-danger"
                  }
                >
                  {b.availableCopies}
                </span>
              </td>

              <td>
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => navigate(`/books/${b.id}/copies`)}
                >
                  View Copies
                </button>
                &nbsp;&nbsp;
                {role === "LIBRARIAN" && (
                  <>
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => navigate(`/books/${b.id}/add-copy`)}
                >
                  Add Copy
                </button>
                
                <button
                  className="btn btn-info btn-sm"
                  onClick={() => navigate(`/books/edit/${b.id}`)}
                >
                  Edit
                </button>
                  </>                         
              )}

              </td>
            </tr>
          ))}

          {books.length === 0 && (
            <tr>
              <td colSpan="8" className="text-center">
                No books found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
