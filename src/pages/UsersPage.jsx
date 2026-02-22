import React, { useEffect, useState } from "react";
import { getAllUsers, updateUserStatus  } from "../services/userService";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaToggleOn, FaToggleOff } from "react-icons/fa";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    getAllUsers()
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Failed to load users", err));
  };

  const handleStatusChange = (userId, currentStatus) => {
  const newStatus = !currentStatus;
  console.log("Updating user ID:", userId, "to status:", newStatus);

  updateUserStatus(userId, newStatus)
    .then(() => {
      loadUsers(); // refresh table
    })
    .catch((err) => {
      console.error("Failed to update user status", err);
    });
};



  return (
    <div className="container mt-4">
      <h3 className="mb-4">Users List</h3>
      {role === "LIBRARIAN" && (
        <>
          <button className="btn btn-success mb-3" onClick={() => navigate("/register")}>Add User</button>
        </>
      )}

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>ROLE</th>
            <th>EMAIL</th>
            <th>ADDRESS</th>
            <th>PHONE NO</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.role}</td>
              <td>{u.email}</td>
              <td>{u.address}</td>
              <td>{u.phone}</td>
            <td className="text-center">
  {role === "LIBRARIAN" && (
    <div className="d-flex justify-content-center gap-2">

      {/* Edit */}
      <button
        className="btn btn-outline-primary btn-sm"
        title="Edit User"
        onClick={() =>
          navigate(`update/${u.id}`, { state: { userId: u.id } })
        }
      >
        <FaEdit />
      </button>

      {/* Status */}
      <button
        className={`btn btn-sm ${
          u.active ? "btn-outline-success" : "btn-outline-danger"
        }`}
        title={u.active ? "Deactivate User" : "Activate User"}
        onClick={() => handleStatusChange(u.id, u.active)}
      >
        {u.active ? <FaToggleOn size={20} /> : <FaToggleOff size={20} />}
      </button>

    </div>
  )}
</td>

            </tr>
          ))}

          {users.length === 0 && (
            <tr>
              <td colSpan="8" className="text-center">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
