import React, { useEffect, useState } from "react";
import { getAllLoans, returnLoan } from "../services/loanService";
import { toast } from "react-toastify";

export default function LoansPage() {

  const [loans, setLoans] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedLoanId, setSelectedLoanId] = useState(null);

  const role = localStorage.getItem("role");
  console.log("User role:", role);
  const userId = localStorage.getItem("userId");
  console.log("User ID:", userId);

  useEffect(() => {
    loadLoans();
  }, []);

  const loadLoans = () => {
    getAllLoans()
      .then(res => setLoans(res.data))
      .catch(() => toast.error("Failed to load loans"));
  };

  // Open popup
  const handleReturnClick = (loanId) => {
    setSelectedLoanId(loanId);
    setShowConfirm(true);
  };

  // Confirm return
  const confirmReturn = async () => {
    try {
      await returnLoan(selectedLoanId);
      toast.success("Book marked as returned successfully");
      setShowConfirm(false);
      loadLoans();
    } catch (err) {
      console.error(err);
      toast.error("Failed to mark book as returned");
    }
  };

  const visibleLoans =
    role === "LIBRARIAN"
      ? loans
      : loans.filter(l => String(l.user.id) === String(userId));

  return (
    <div className="container mt-4">

      <h3 className="mb-4">Loans List</h3>

      <table className="table">
        <thead className="table-primary text-white">
          <tr>
            <th>User Name</th>
            <th>Role</th>
            <th>ISBN</th>
            <th>Book Title</th>
            <th>Book Location</th>
            <th>StudentID</th>
            <th>Loan Date</th>
            <th>Due Date</th>
            <th>Status</th>
            {role === "LIBRARIAN" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {visibleLoans.map(l => (
            <tr key={l.id}>
              <td>{l.user.name}</td>
              <td>{l.user.role}</td>
              <td>{l.book.isbn}</td>
              <td>{l.book.title}</td>
              <td>{l.book.location}</td>
              <td>{l.user.studentId}</td>
              <td>{l.loanDate}</td>
              <td>{l.dueDate}</td>
              <td>{l.status === "RETURNED" ? (
                  <span className="badge bg-danger">Returned</span>
                    ) : (
                  <span className="badge bg-success">Active</span>
                    )}
              </td>

              {role === "LIBRARIAN" && (
                <td>
                  <button
                    className="btn btn-success btn-sm"
                    disabled={l.status === "RETURNED"}
                    onClick={() => handleReturnClick(l.id)}
                  >
                    Mark as Returned
                  </button>
                </td>
              )}
            </tr>
          ))}

          {visibleLoans.length === 0 && (
            <tr>
              <td colSpan="11" className="text-center">
                No loans found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ✅ React Popup Modal */}
      {showConfirm && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Confirm Return</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowConfirm(false)}
                ></button>
              </div>

              <div className="modal-body">
                Are you sure you want to mark this book as returned?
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
                  onClick={confirmReturn}
                >
                  Yes, Return
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
