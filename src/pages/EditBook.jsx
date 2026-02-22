import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    isbn: "",
    title: "",
    author: "",
    publisher: "",
    subject: ""
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios
      .get(`http://localhost:8081/catalog/api/books/${id}`)
      .then(res => setBook(res.data))
      .catch(() => toast.error("Failed to load book"));
  }, [id]);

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
      await axios.put(
        `http://localhost:8081/catalog/api/books/${id}`,
        book
      );

      toast.success("Book updated successfully!");

      setTimeout(() => {
        navigate("/books");
      }, 1200);

    } catch (error) {
      toast.error("Update failed. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">

        <div className="card-header bg-warning">
          <h4>Edit Book</h4>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label>ISBN</label>
              <input className="form-control" value={book.isbn} disabled />
            </div>

            <div className="mb-3">
              <label>Title</label>
              <input
                className="form-control"
                name="title"
                value={book.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label>Author</label>
              <input
                className="form-control"
                name="author"
                value={book.author}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label>Publisher</label>
              <input
                className="form-control"
                name="publisher"
                value={book.publisher}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label>Subject</label>
              <input
                className="form-control"
                name="subject"
                value={book.subject}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="btn btn-warning me-2"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Book"}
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

export default EditBook;
