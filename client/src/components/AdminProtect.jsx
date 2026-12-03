import React from 'react';
import { Navigate } from 'react-router-dom';

const AdminProtect = ({ children }) => {
  const accessToken = localStorage.getItem("accessToken") || localStorage.getItem("authToken");
  const role = localStorage.getItem("role");

  if (!accessToken) {
    return <Navigate to="/login" />;
  }

  if (role !== "admin") {
    return <Navigate to="/home" />;
  }

  return children;
};

export default AdminProtect;