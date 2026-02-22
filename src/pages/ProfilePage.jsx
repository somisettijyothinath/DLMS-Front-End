import React, { useEffect, useState } from "react";
import { getUserById } from "../services/userService";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const [userData, setUserData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {
    if (userId) {
      getUserById(userId)
        .then(res => setUserData(res.data))
        .catch(err => console.error(err));
    }
  }, [userId]);

  if (!userData) return <h3 className="text-center mt-4">Loading Profile...</h3>;

  const handleUpdate = () => {
    navigate(`/profile/update/${userId}`);
  };

  return (
    <div className="container mt-4 col-md-6">
      <div className="card p-4 shadow text-center">

        <h3 className="mb-3">My Profile</h3>

        {/* Profile Photo */}
        <div className="mb-3">
          <img
            src={
              userData.profilePhoto
                ? `data:image/jpeg;base64,${userData.profilePhoto}`
                : "https://via.placeholder.com/150"
            }
            alt="profile"
            className="rounded-circle"
            style={{ width: "120px", height: "120px", objectFit: "cover", border: "3px solid #007bff", cursor: "pointer" }}
            onClick={() => setShowModal(true)}
          />
        </div>

        {/* Table */}
        <table className="table table-bordered mx-auto" style={{ width: "80%" }}>
          <tbody className="text-center">
            <tr><th>Name</th><td>{userData.name}</td></tr>
            <tr><th>Email</th><td>{userData.email}</td></tr>
            <tr><th>Phone</th><td>{userData.phone}</td></tr>
            <tr><th>Address</th><td>{userData.address}</td></tr>
            <tr><th>Role</th><td>{userData.role}</td></tr>
            {userData.role === "STUDENT" && (
              <tr><th>Student ID</th><td>{userData.studentId}</td></tr>
            )}
          </tbody>
        </table>

        <button className="btn btn-primary mt-3" onClick={handleUpdate}>
          Update Details
        </button>
      </div>

      {/* Modal for full image */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" onClick={() => setShowModal(false)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Profile Photo</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body text-center">
                <img
                  src={
                    userData.profilePhoto
                      ? `data:image/jpeg;base64,${userData.profilePhoto}`
                      : "https://via.placeholder.com/300"
                  }
                  alt="full-profile"
                  className="img-fluid rounded"
                />
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
