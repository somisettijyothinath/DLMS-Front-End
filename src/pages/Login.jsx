// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/users/login", { email, password });
      const user = res.data;

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user.id);

      setError("");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      const errorMessage =
    err.response?.data?.message ||
    err.response?.data ||
    "Login failed. Please try again.";

  setError(errorMessage);
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <form className="card p-4 shadow" onSubmit={handleLogin}>
        <h3 className="text-center mb-3">Login</h3>

      {error && (
    <div className="alert alert-danger alert-dismissible fade show" role="alert">
      {error}
      <button
        type="button"
        className="btn-close"
        onClick={() => setError("")}
      ></button>
    </div>
  )}
        <input
          className={`form-control mb-2`}
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");

          }}
          
        />

        <input
          className={`form-control mb-2`}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
        />

        <button className="btn btn-primary w-100" type="submit">
          Login
        </button>

        {/* ⭐ Add register link */}
        <p className="text-center mt-3">
          New user?{" "}
          <Link to="/register" className="text-primary">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}
