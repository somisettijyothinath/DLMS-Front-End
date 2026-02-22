// src/services/userService.js
import api from "./api";

// Get logged-in user by ID
export const getUserById = (id) => {
  return api.get(`/api/users/${id}`);
};

// Count total students
export const countStudents = () => {
  return api.get(`/api/users/count/students`);
};

// Count total librarians
export const countLibrarians = () => {
  return api.get(`/api/users/count/librarians`);
};

export const getAllUsers = () => {
  return api.get(`/api/users`);
};

export const updateUserStatus = (userId, status) => {
  return api.patch(`/api/users/${userId}/status`,
    null,
    {
      params: { status }
    }
  );
};
