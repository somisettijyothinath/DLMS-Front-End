import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { getBookCopies, deleteBookCopy } from "../services/catalogService";
import { issueLoan } from "../services/loanService";
import { toast } from "react-toastify";

export default function BookCopiesPage() {

  const { bookId } = useParams();

  const [copies, setCopies] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedCopyId, setSelectedCopyId] = useState(null);

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const loadCopies = useCallback(() => {
    getBookCopies(bookId)
      .then(res => setCopies(res.data))
      .catch(() => {
        toast.error("Failed to load copies");
        setCopies([]);
      });
  }, [bookId]);

  useEffect(() => {
    loadCopies();
  }, [loadCopies]);

  // ✅ Loan logic
  const handleLoan = async (copyId) => {
    if (!userId) {
      toast.error("Login required");
      return;
    }

    try {
      const res = await issueLoan(userId, bookId, copyId);

      if (res.status === 200 || res.status === 201) {
        toast.success("Loan successful");
        loadCopies();
      } else {
        toast.error("Loan failed");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Loan failed");
    }
  };

  // ✅ Open delete popup
  const handleDeleteClick = (copyId) => {
    setSelectedCopyId(copyId);
    setShowConfirm(true);
  };

  // ✅ Confirm delete
  const confirmDelete = async () => {
    try {
      await deleteBookCopy(selectedCopyId);
      toast.success("Copy deleted successfully");
      setShowConfirm(false);
      loadCopies();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="container mt-4">

      <h3>Copies for Book #{bookId}</h3>

      <table className="table table-bordered table-auto mt-3">
        <thead className="table-dark">
          <tr>
            <th>Copy Number</th>
            <th>Status</th>
            <th>Rack</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {copies.map(c => (
            <tr key={c.id}>
              <td>{c.copyNumber}</td>
              <td>{c.status}</td>
              <td>{c.rackLocation}</td>
              <td>

                {(role === "STUDENT" || role === "LIBRARIAN") && (
                  <button
                    className="btn btn-sm btn-success me-2"
                    disabled={c.status !== "AVAILABLE"}
                    onClick={() => handleLoan(c.id)}
                  >
                    Loan
                  </button>
                )}

                {role === "LIBRARIAN" && (
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDeleteClick(c.id)}
                  >
                    Delete
                  </button>
                )}

              </td>
            </tr>
          ))}

          {copies.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center">
                No copies found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ✅ React Delete Confirmation Popup */}
      {showConfirm && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Delete Copy</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowConfirm(false)}
                ></button>
              </div>

              <div className="modal-body">
                Are you sure you want to delete this book copy?
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowConfirm(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-danger"
                  onClick={confirmDelete}
                >
                  Yes, Delete
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
