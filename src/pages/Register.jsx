import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function Register() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "STUDENT",
    phone: "",
    address: "",
    studentId: "",
    profilePhoto: "",
    photoFilename: ""
  });

  const navigate = useNavigate();

  // Handle Input
  const updateField = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  // Convert Image → Base64
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const base64String = reader.result.split(",")[1]; // remove prefix
      setForm({
        ...form,
        profilePhoto: base64String,
        photoFilename: file.name
      });
    };

    reader.readAsDataURL(file);
  };

  // Submit Form
  const handleRegister = async () => {
    try {
      await api.post("/api/users", form);
      alert("Account Created!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Registration Failed");
    }
  };

  return (
    <div className="container mt-5 col-md-6">
      <div className="card p-4 shadow">
        <h3 className="text-center">Register</h3>

        <input
          type="text"
          className="form-control mt-3"
          placeholder="Full Name"
          onChange={(e) => updateField("name", e.target.value)}
        />

        <input
          type="email"
          className="form-control mt-3"
          placeholder="Email"
          onChange={(e) => updateField("email", e.target.value)}
        />

        <input
          type="password"
          className="form-control mt-3"
          placeholder="Password"
          onChange={(e) => updateField("password", e.target.value)}
        />

        {/* Role Dropdown */}
        <select
          className="form-control mt-3"
          onChange={(e) => updateField("role", e.target.value)}
        >
          <option value="STUDENT">Student</option>
          <option value="LIBRARIAN">Librarian</option>
        </select>

        <input
          type="text"
          className="form-control mt-3"
          placeholder="Phone"
          onChange={(e) => updateField("phone", e.target.value)}
        />

        <input
          type="text"
          className="form-control mt-3"
          placeholder="Address"
          onChange={(e) => updateField("address", e.target.value)}
        />

        {/* Only for Students */}
        {form.role === "STUDENT" && (
          <input
            type="text"
            className="form-control mt-3"
            placeholder="Student ID"
            onChange={(e) => updateField("studentId", e.target.value)}
          />
        )}

        {/* Photo Upload */}
        <label className="mt-3">Upload Profile Photo</label>
        <input
          type="file"
          className="form-control"
          accept="image/*"
          onChange={handlePhotoUpload}
        />

        <button className="btn btn-success mt-3 w-100" onClick={handleRegister}>
          Register
        </button>
        <p className="text-center mt-3">
            Already have an account?{" "}
          <Link to="/" className="text-primary">
           Login
          </Link>
        </p>
      </div>
    </div>
  );
}
