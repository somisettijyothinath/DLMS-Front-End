import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api"; // axios instance

export default function UpdateProfilePage() {
  const { userId } = useParams(); // from URL
  const navigate = useNavigate();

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

  const [preview, setPreview] = useState(""); // preview image

  // Load user data
  useEffect(() => {
    if (userId) {
      api.get(`/api/users/${userId}`)
        .then(res => {
          const data = res.data;
          setForm({
            name: data.name || "",
            email: data.email || "",
            password: "", // blank for security
            role: data.role || "STUDENT",
            phone: data.phone || "",
            address: data.address || "",
            studentId: data.studentId || "",
            profilePhoto: data.profilePhoto || "",
            photoFilename: data.photoFilename || ""
          });
          if (data.profilePhoto) setPreview(`data:image/jpeg;base64,${data.profilePhoto}`);
        })
        .catch(err => console.error(err));
    }
  }, [userId]);

  // Handle input changes
  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Handle image upload & convert to base64
  const handleFileChange = e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm(prev => ({
        ...prev,
        profilePhoto: reader.result.split(",")[1], // base64 only
        photoFilename: file.name
      }));
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Handle form submit
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/api/users/${userId}`, form);
      alert("Profile updated successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Update failed.");
    }
  };

  return (
    <div className="container mt-5 col-md-6">
      <form className="card p-4 shadow" onSubmit={handleUpdate}>
        <h3 className="text-center mb-3">Update Profile</h3>

        <div className="text-center mb-3">
          <img
            src={preview || "https://via.placeholder.com/150"}
            alt="profile"
            className="rounded-circle"
            style={{ width: "120px", height: "120px", objectFit: "cover", border: "3px solid #007bff" }}
          />
          <input
            type="file"
            className="form-control mt-2"
            onChange={handleFileChange}
          />
        </div>

        <input
          type="text"
          name="name"
          className="form-control mb-2"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          className="form-control mb-2"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          className="form-control mb-2"
          placeholder="Password (leave blank to keep current)"
          value={form.password}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          className="form-control mb-2"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <input
          type="text"
          name="address"
          className="form-control mb-2"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />
        {form.role === "STUDENT" && (
          <input
            type="text"
            name="studentId"
            className="form-control mb-2"
            placeholder="Student ID"
            value={form.studentId}
            onChange={handleChange}
          />
        )}

        <button className="btn btn-success w-100 mt-3" type="submit">Update</button>
      </form>
    </div>
  );
}
