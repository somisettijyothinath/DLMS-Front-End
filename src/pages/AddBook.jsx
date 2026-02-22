import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function AddBook() {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    isbn: "",
    title: "",
    author: "",
    publisher: "",
    subject: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:8081/catalog/api/books",
        book
      );

      toast.success("Book added successfully!");

      setTimeout(() => {
        navigate("/books");
      }, 1200);

    } catch (error) {
      console.error(error);
      toast.error("Failed to add book!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">

        <div className="card-header bg-primary text-white">
          <h4>Add New Book</h4>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">ISBN</label>
              <input
                type="text"
                name="isbn"
                className="form-control"
                value={book.isbn}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                name="title"
                className="form-control"
                value={book.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Author</label>
              <input
                type="text"
                name="author"
                className="form-control"
                value={book.author}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Publisher</label>
              <input
                type="text"
                name="publisher"
                className="form-control"
                value={book.publisher}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Subject</label>
              <input
                type="text"
                name="subject"
                className="form-control"
                value={book.subject}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary me-2"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Book"}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/books")}
              disabled={loading}
            >
              Cancel
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default AddBook;
