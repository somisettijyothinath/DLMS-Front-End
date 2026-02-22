// src/components/Header.jsx
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <Link className="navbar-brand" to="/dashboard">Digital Library</Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item"><Link className="nav-link" to="/dashboard">Home</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/books">Books</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/loans">Loan Section</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/profile">Profile</Link></li>
          <li className="nav-item">
            <button onClick={handleLogout} className="btn btn-light ms-3">Logout</button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
