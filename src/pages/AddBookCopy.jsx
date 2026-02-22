import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function AddBookCopy() {
  const { bookId } = useParams();
  const navigate = useNavigate();

  const [copy, setCopy] = useState({
    copyNumber: "",
    rackLocation: "",
    status: "AVAILABLE"
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCopy({
      ...copy,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      bookId: Number(bookId),
      copyNumber: copy.copyNumber,
      rackLocation: copy.rackLocation,
      status: copy.status
    };

    try {
      await axios.post(
        "http://localhost:8081/catalog/api/books/copies",
        payload
      );
      toast.success("Book copy added successfully");
      navigate("/books");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add book copy");
    }finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header bg-success text-white">
          <h4>Add Book Copy</h4>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Copy Number</label>
              <input
                type="text"
                name="copyNumber"
                className="form-control"
                value={copy.copyNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Rack Location</label>
              <input
                type="text"
                name="rackLocation"
                className="form-control"
                value={copy.rackLocation}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Status</label>
              <select
                name="status"
                className="form-select"
                value={copy.status}
                onChange={handleChange}
              >
                <option value="AVAILABLE">AVAILABLE</option>
                <option value="ISSUED">ISSUED</option>
              </select>
            </div>

            <button type="submit" className="btn btn-success me-2">
              Save Copy
              {loading ? "Saving..." : "Save Book"}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/books")}
            >
              Cancel
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default AddBookCopy;
