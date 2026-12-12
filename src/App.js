import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Login from "./componenet/Assesst/Login/Login";
import AdminUsers from "./componenet/Assesst/Admin/AdminUsers";
import Dashboard from "./componenet/Assesst/Dashboard/Dashboard";
import Profile from "./componenet/Assesst/Profile/Profile";
import PrivateRoute from "./componenet/Assesst/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            <PrivateRoute allowedRoles={["SuperAdmin", "Admin"]}>
              <AdminUsers />
            </PrivateRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;