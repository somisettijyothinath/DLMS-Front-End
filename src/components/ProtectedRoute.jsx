// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const user = localStorage.getItem("user");
  if (!user) {
    // not logged in
    return <Navigate to="/" replace />;
  }
  return children;
}
